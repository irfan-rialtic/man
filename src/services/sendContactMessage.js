import emailjs from "@emailjs/browser";
import { CONTACT_EMAIL } from "../constants/Contact";

// Contact form delivery: FormSubmit first, EmailJS as an optional backup.
//
// `fields` always has: first_name, last_name, mail_id, subject, message (all trimmed).
// Resolves with the name of the provider that delivered the message and rejects with a
// ContactError (with a `reason`) only if every provider failed.

// FormSubmit accepts the address itself or the random code it gives you after activation
// (the code keeps your address out of the page source - recommended for production).
const FORMSUBMIT_ID = (import.meta.env.REACT_APP_FORMSUBMIT_ID || CONTACT_EMAIL).trim();
const FORMSUBMIT_TIMEOUT_MS = 12000;
const RETRY_DELAY_MS = 800;

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.REACT_APP_EMAILJS_PUBLIC_KEY,
};
const emailJsConfigured = Object.values(EMAILJS_CONFIG).every(Boolean);

// reason: "activation" (FormSubmit not activated yet) | "network" | "rejected" | "http"
export class ContactError extends Error {
  constructor(message, reason) {
    super(message);
    this.name = "ContactError";
    this.reason = reason;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Same subject line as the EmailJS template:
//   Message from - {{first_name}} || {{mail_id}} regarding {{subject}}
const buildSubject = (fields) =>
  `Message from - ${fields.first_name} || ${fields.mail_id} regarding ${fields.subject}`;

async function postToFormSubmit(fields) {
  // Don't let a hanging request freeze the form
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FORMSUBMIT_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        // Keys become the row labels of the email's table
        "First Name": fields.first_name,
        "Last Name": fields.last_name,
        "Mail Id": fields.mail_id,
        Subject: fields.subject,
        Message: fields.message,
        Source: "Portfolio contact form",
        // FormSubmit options
        _subject: buildSubject(fields),
        _replyto: fields.mail_id,
        _template: "table",
        _captcha: "false", // spam is handled by the honeypot + cooldown in the form
      }),
    });
  } catch (error) {
    // fetch only rejects for network problems or our own timeout
    throw new ContactError(
      error?.name === "AbortError" ? "FormSubmit timed out" : "FormSubmit is unreachable",
      "network"
    );
  } finally {
    clearTimeout(timer);
  }

  // FormSubmit can answer HTTP 200 with { success: "false", message: "..." }
  const result = await response.json().catch(() => ({}));
  if (response.ok && String(result.success) === "true") return;

  const message = result.message || `FormSubmit responded with HTTP ${response.status}`;
  if (/activat/i.test(message)) throw new ContactError(message, "activation");
  throw new ContactError(message, response.ok ? "rejected" : "http");
}

// One quick retry, only for transient network failures
async function sendWithFormSubmit(fields) {
  try {
    await postToFormSubmit(fields);
  } catch (error) {
    if (error.reason !== "network") throw error;
    await sleep(RETRY_DELAY_MS);
    await postToFormSubmit(fields);
  }
}

async function sendWithEmailJS(fields) {
  // The template's variables are exactly the form field names
  try {
    await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, fields, {
      publicKey: EMAILJS_CONFIG.publicKey,
    });
  } catch (error) {
    throw new ContactError(error?.text || error?.message || "EmailJS failed", "http");
  }
}

// EmailJS only joins the chain when it is configured (so it never adds a bogus failure)
const PROVIDERS = [
  { name: "FormSubmit", send: sendWithFormSubmit },
  ...(emailJsConfigured ? [{ name: "EmailJS", send: sendWithEmailJS }] : []),
];

export async function sendContactMessage(fields) {
  const failures = [];

  for (const provider of PROVIDERS) {
    try {
      await provider.send(fields);
      return provider.name;
    } catch (error) {
      failures.push({ provider: provider.name, error });
      console.warn(`[contact] ${provider.name} failed:`, error.message);
    }
  }

  const first = failures[0].error;
  if (first.reason === "activation") {
    console.error(
      `[contact] FormSubmit has not been activated for this address yet. Open the activation email it sent to the inbox and click "Activate Form", then try again.`
    );
  }
  throw new ContactError(
    failures.map((f) => `${f.provider}: ${f.error.message}`).join(" | "),
    first.reason
  );
}

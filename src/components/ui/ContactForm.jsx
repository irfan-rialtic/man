import { useState, useRef, useCallback, useEffect } from "react";
import { sendContactMessage } from "../../services/sendContactMessage";
import { CONTACT_EMAIL, buildMailtoUrl } from "../../constants/Contact";
import "../../styles/ContactForm.scss";

const SUCCESS_TIMEOUT = 6000;
const ERROR_TIMEOUT = 14000; // longer: the visitor may want to use the fallback link
const COOLDOWN_MS = 30000; // minimum gap between two sent messages
const COOLDOWN_KEY = "contact:lastSentAt";
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Form field names. They are also the {{variables}} of the EmailJS backup template;
// mail_id is used as Reply-To.
const TEMPLATE_FIELDS = ["first_name", "last_name", "mail_id", "subject", "message"];

// Hidden "honeypot" field: invisible to people, but spam bots tend to fill it in
const HONEYPOT_FIELD = "_honey";

// localStorage can throw (private mode, blocked storage): treat that as "no cooldown"
const readLastSent = () => {
  try {
    return Number(localStorage.getItem(COOLDOWN_KEY)) || 0;
  } catch {
    return 0;
  }
};
const writeLastSent = () => {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
};

function ContactForm() {
  const formRef = useRef(null);
  const sendingRef = useRef(false); // guards against double submits before state updates
  const [status, setStatus] = useState({ type: "", message: "", fallbackUrl: "" });
  const [sending, setSending] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const notificationTimer = useRef(null);
  useEffect(() => () => clearTimeout(notificationTimer.current), []);

  const showNotification = useCallback((type, message, fallbackUrl = "") => {
    clearTimeout(notificationTimer.current); // a new message resets the timer
    setStatus({ type, message, fallbackUrl });
    notificationTimer.current = setTimeout(
      () => setStatus({ type: "", message: "", fallbackUrl: "" }),
      type === "success" ? SUCCESS_TIMEOUT : ERROR_TIMEOUT
    );
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!formRef.current || sendingRef.current) return;

    const formData = new FormData(formRef.current);

    // A bot filled the honeypot: act as if it worked, but send nothing
    if (String(formData.get(HONEYPOT_FIELD) ?? "").trim()) {
      showNotification("success", "Thank you! Your message has been sent.");
      formRef.current.reset();
      return;
    }

    const fields = Object.fromEntries(
      TEMPLATE_FIELDS.map((field) => [field, String(formData.get(field) ?? "").trim()])
    );

    // Refresh the inline email error on every submit so a stale message never lingers
    const emailValid = EMAIL_REGEX.test(fields.mail_id);
    setEmailError(!emailValid && fields.mail_id !== "");

    // `required` lets whitespace-only input through; every field must have content
    if (TEMPLATE_FIELDS.some((field) => !fields[field])) {
      showNotification("error", "Please fill in all the fields.");
      return;
    }
    if (!emailValid) return;

    const waitMs = COOLDOWN_MS - (Date.now() - readLastSent());
    if (waitMs > 0) {
      showNotification(
        "error",
        `Your last message was just sent. Please wait ${Math.ceil(waitMs / 1000)}s before sending another.`
      );
      return;
    }

    sendingRef.current = true;
    setSending(true);
    try {
      await sendContactMessage(fields);
      writeLastSent();
      showNotification(
        "success",
        `Thank you, ${fields.first_name} ${fields.last_name}! Your message has been sent.`
      );
      formRef.current?.reset();
    } catch (error) {
      console.error("[contact]", error);
      // The form is NOT reset, so nothing the visitor typed is lost. Offer a direct route.
      showNotification(
        "error",
        "Sorry, your message could not be sent right now.",
        buildMailtoUrl({
          subject: fields.subject,
          body: `${fields.message}\n\n- ${fields.first_name} ${fields.last_name} (${fields.mail_id})`,
        })
      );
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  const inputClass =
    "text-cyan-100 border-2 border-purple-800 px-6 py-4 bg-transparent w-full cus-field";

  return (
    <div className="w-full flex flex-col md:p-4">
      {/* Notification (announced to screen readers) */}
      {status.type && (
        <div className="contact-toast" role={status.type === "error" ? "alert" : "status"}>
          <div className={`contact-toast__box ${status.type === "success" ? "is-success" : "is-error"}`}>
            <p>{status.message}</p>
            {status.fallbackUrl && (
              <p className="contact-toast__fallback">
                Please email me directly at{" "}
                <a href={status.fallbackUrl}>{CONTACT_EMAIL}</a> (your message is kept below).
              </p>
            )}
          </div>
        </div>
      )}

      <h2 className="text-gray-400 text-3xl dialog comic title w-fit">Drop a message :</h2>

      <form ref={formRef} onSubmit={sendEmail} noValidate aria-busy={sending}>
        {/* Spam trap: hidden from people and screen readers, often filled by bots */}
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />

        <div className="flex flex-col gap-y-6 md:gap-y-8 py-4 w-full mt-3">
          {/* Name fields */}
          <div className="flex flex-col md:flex-row justify-start gap-y-6 md:gap-y-0 md:gap-x-8">
            <div className="input_wrap w-full md:w-1/2">
              <input type="text" name="first_name" autoComplete="given-name" maxLength={60} required className={inputClass} />
              <label>First Name*</label>
            </div>
            <div className="input_wrap w-full md:w-1/2">
              <input type="text" name="last_name" autoComplete="family-name" maxLength={60} required className={inputClass} />
              <label>Last Name*</label>
            </div>
          </div>

          {/* Email */}
          <div className="input_wrap">
            <input
              type="text"
              name="mail_id"
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={254}
              required
              aria-invalid={emailError}
              className={`${inputClass} ${emailError ? "border-red-500" : ""}`}
            />
            <label>Mail ID*</label>
            {emailError && <p className="text-red-500 text-sm mt-1">Please enter a valid email address</p>}
          </div>

          {/* Subject */}
          <div className="input_wrap">
            <input type="text" name="subject" maxLength={150} required className={inputClass} />
            <label>Subject Line*</label>
          </div>

          {/* Message */}
          <div className="input_wrap">
            <textarea name="message" maxLength={3000} required className={`${inputClass} h-28`} />
            <label>Message*</label>
          </div>

          {/* Submit */}
          <div className="flex flex-row cus-btn justify-between items-center">
            <button
              type="submit"
              disabled={sending}
              className={`px-6 py-2 rounded-md transition ${
                sending ? "bg-gray-600 cursor-not-allowed" : "bg-purple-700 hover:bg-purple-800 cursor-pointer"
              }`}
            >
              {sending ? "SENDING..." : "SEND"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;

// Single source of truth for how people can reach Mohammed.
export const CONTACT_EMAIL = "man380028@gmail.com";

// A pre-filled "write an email" link (opens the visitor's mail app)
export const buildMailtoUrl = ({ subject = "", body = "" } = {}) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    body.slice(0, 1500) // keep the URL short enough for mail apps
  )}`;

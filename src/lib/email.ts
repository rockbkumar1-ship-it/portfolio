import type { MouseEvent } from "react";

const isMobile = () =>
  typeof navigator !== "undefined" &&
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export function mailtoUrl(to: string, subject = "", body = "") {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${to}${params.length ? `?${params.join("&")}` : ""}`;
}

export function gmailComposeUrl(to: string, subject = "", body = "") {
  return (
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}` +
    `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  );
}

/**
 * Opens an email compose window.
 * - Phones: opens the default mail app (mailto:)
 * - Desktop: opens Gmail compose in a new tab (works even without a mail app)
 */
export function openEmail(to: string, subject = "", body = "") {
  if (isMobile()) {
    window.location.href = mailtoUrl(to, subject, body);
  } else {
    window.open(gmailComposeUrl(to, subject, body), "_blank", "noopener,noreferrer");
  }
}

/** onClick handler for <a href="mailto:..."> links */
export function emailClick(
  e: MouseEvent<HTMLElement>,
  to: string,
  subject = "",
  body = "",
) {
  e.preventDefault();
  openEmail(to, subject, body);
}
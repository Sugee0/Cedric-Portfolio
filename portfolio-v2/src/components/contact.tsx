"use client";

import { useState } from "react";
import { email, profile } from "../content/portfolio";

export default function Contact() {
  const [stamp, setStamp] = useState(0);
  const [status, setStatus] = useState("");
  const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
      setStamp(count => count + 1);
    } catch {
      setStatus("Could not copy automatically. Select and copy the email address above.");
    }
  }

  return (
    <section aria-labelledby="contact" className="editorial-contact">
      <div className="contact-intro">
        <span className="postage" aria-hidden="true"><span className="brand-flower" /></span>
        <h2 id="contact" tabIndex={-1}>Contact</h2>
        <p>Let’s make <em>something.</em></p>
        <p className="contact-address">{email}</p>
      </div>
      <div className="contact-actions">
        <div className="contact-buttons">
          <a href={gmail} target="_blank" rel="noopener noreferrer" className="press-button">Open Gmail<span className="sr-only"> (new tab)</span></a>
          <button type="button" onClick={copyEmail} className="secondary-button">Copy email</button>
        </div>
        <div className="contact-confirmation">
          <p role="status" className="contact-status">{status}</p>
          {status === "Email copied." && <span key={stamp} className="copied-stamp" aria-hidden="true">Copied</span>}
        </div>
        <div className="contact-links">
          <a href={`mailto:${email}`} className="text-link">Open email app</a>
          <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="text-link">Download Résumé (PDF)</a>
          <a href={profile.github} className="text-link">GitHub profile</a>
        </div>
      </div>
    </section>
  );
}

"use client";

import Arrow from "../components/arrow";
import { useState } from "react";
import { email, profile } from "../content/portfolio";

export default function Contact() {
  const [status, setStatus] = useState("");
  const gmail =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(email);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus(
        "Could not copy automatically. Select and copy the email address above.",
      );
    }
  }

  return (
    <section aria-labelledby="contact" className="contact">
      <h2
        id="contact"
        tabIndex={-1}
        className="text-2xl font-semibold md:text-3xl"
      >
        Contact
      </h2>
      <p className="address mt-4 max-w-full select-all [overflow-wrap:anywhere] font-semibold">
        {email}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={gmail}
          target="_blank"
          rel="noopener noreferrer"
          className="action primary"
        >
          Open Gmail{" "}
          <span className="ml-2" aria-hidden="true">
            <Arrow />
          </span>
          <span className="sr-only"> (new tab)</span>
        </a>
        <button type="button" onClick={copyEmail} className="action">
          Copy email
        </button>
      </div>
      <p role="status" className="mt-2 min-h-6 text-sm text-white">
        {status}
      </p>
      <div className="flex flex-wrap items-center gap-x-6">
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4"
        >
          Open email app
        </a>
        <a
          href="/Cedric_Dela_Cruz_Resume.pdf"
          download="Cedric_Dela_Cruz_Resume.pdf"
          className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4"
        >
          Download Résumé (PDF)
        </a>
        <a
          href={profile.github}
          className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4"
        >
          GitHub profile
        </a>
      </div>
    </section>
  );
}

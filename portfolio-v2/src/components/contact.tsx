"use client";

import { useState } from "react";
import { email, profile } from "../content/portfolio";

export default function Contact() {
  const [status, setStatus] = useState("");
  const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("Could not copy automatically. Select and copy the email address above.");
    }
  }

  return (
    <section aria-labelledby="contact" className="editorial-contact mt-10 py-10 sm:py-14 lg:py-20">
      <p className="editorial-kicker">06 / Get in touch</p>
      <h2 id="contact" tabIndex={-1} className="text-2xl font-semibold md:text-3xl">Contact</h2>
      <p className="contact-accent font-serif text-2xl italic sm:text-4xl">Let’s build something.</p>
      <p className="mt-4 text-white">Interested in working together? Feel free to reach out.</p>
      <p className="mt-4 max-w-full select-all [overflow-wrap:anywhere] font-semibold">{email}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href={gmail} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center contact-primary px-5 font-semibold hover:underline">Open Gmail <span className="ml-2" aria-hidden="true">↗</span><span className="sr-only"> (new tab)</span></a>
        <button type="button" onClick={copyEmail} className="inline-flex min-h-12 cursor-pointer items-center justify-center border border-current px-5 font-semibold contact-secondary hover:underline">Copy email</button>
      </div>
      <p role="status" className="mt-2 min-h-6 text-sm text-muted">{status}</p>
      <div className="flex flex-wrap items-center gap-x-6">
        <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4">Open email app</a>
        <a href="/Cedric_Dela_Cruz_Resume.pdf" download="Cedric_Dela_Cruz_Resume.pdf" className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4">Download Résumé (PDF)</a>
        <a href={profile.github} className="inline-flex min-h-11 items-center contact-secondary underline underline-offset-4">GitHub profile</a>
      </div>
    </section>
  );
}

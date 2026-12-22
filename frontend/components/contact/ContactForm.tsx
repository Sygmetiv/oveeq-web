"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site";

// FormSubmit AJAX endpoint with a honeypot spam trap.
// NOTE: this inbox is not the address shown on the site (CONTACT.emailLabel in lib/site.ts). The owner has not
// confirmed which one is right, so the recipient is unchanged. A new FormSubmit address must be activated
// (FormSubmit sends a confirmation email to it on the first submission).
const ENQUIRY_EMAIL = process.env.NEXT_PUBLIC_ENQUIRY_EMAIL || "adil@oveeq.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const needsRef = useRef<HTMLTextAreaElement>(null);
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  // Vendor pages link here with ?topic=<product or category>; pre-fill the message so the enquiry has context.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic")?.trim().slice(0, 120);
    const box = needsRef.current;
    if (topic && box && !box.value) box.value = `I would like to talk to an expert about: ${topic}.\n\n`;
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const field = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value ?? "";

    // Honeypot spam trap: real visitors never see or fill this field, bots often do.
    if (field("_honey")) return;

    const payload = {
      _subject: "New website enquiry: " + field("Full_Name").trim(),
      _template: "table",
      _captcha: "false",
      Full_Name: field("Full_Name"),
      Email_Address: field("Email_Address"),
      Phone_Number: field("Phone_Number"),
      Company_Name: field("Company_Name"),
      Area_of_Interest: field("Area_of_Interest"),
      Your_Needs: field("Your_Needs"),
    };

    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + ENQUIRY_EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      await res.json();
      if (!res.ok) throw new Error("Submit failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="ds-form" onSubmit={handleSubmit}>
      <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="ds-field">
        <label htmlFor={id("Full_Name")}>Full name *</label>
        <input id={id("Full_Name")} name="Full_Name" type="text" autoComplete="name" required />
      </div>
      <div className="ds-field">
        <label htmlFor={id("Email_Address")}>Email *</label>
        <input id={id("Email_Address")} name="Email_Address" type="email" autoComplete="email" required />
      </div>
      <div className="ds-field">
        <label htmlFor={id("Phone_Number")}>
          Phone <span className="ds-optional">(optional)</span>
        </label>
        <input id={id("Phone_Number")} name="Phone_Number" type="tel" autoComplete="tel" />
      </div>
      <div className="ds-field">
        <label htmlFor={id("Company_Name")}>Company *</label>
        <input id={id("Company_Name")} name="Company_Name" type="text" autoComplete="organization" required />
      </div>
      <div className="ds-field ds-field--wide">
        <label htmlFor={id("Area_of_Interest")}>Area of interest</label>
        <select id={id("Area_of_Interest")} name="Area_of_Interest" defaultValue="">
          <option value="" disabled>
            Select a service area
          </option>
          <option>Hardware &amp; Infrastructure</option>
          <option>Professional Services</option>
          <option>Digital Solutions</option>
          <option>Cybersecurity</option>
          <option>Cloud Migration</option>
          <option>Multiple Areas</option>
          <option>Not Sure Yet</option>
        </select>
      </div>
      <div className="ds-field ds-field--wide">
        <label htmlFor={id("Your_Needs")}>Message *</label>
        <textarea id={id("Your_Needs")} name="Your_Needs" ref={needsRef} required />
      </div>
      <button type="submit" className="ds-btn ds-btn--primary" disabled={status === "sending" || status === "sent"}>
        {status === "idle" && "Send message"}
        {status === "sending" && "Sending…"}
        {status === "sent" && "Message sent ✓"}
        {status === "error" && "Try again: send message"}
      </button>
      <p
        className={`ds-form__note${status === "error" ? " ds-form__note--error" : ""}`}
        id="form-status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {status === "sent" ? (
          "Thanks, your message is on its way."
        ) : status === "error" ? (
          <>
            Something went wrong sending this automatically. Please email us directly at{" "}
            <a href={CONTACT.emailHref}>{CONTACT.emailLabel}</a> and we&apos;ll pick it up from there.
          </>
        ) : (
          "Your information is kept confidential and never shared."
        )}
      </p>
    </form>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

// Same behaviour as handleSubmit() in the original contact.html: FormSubmit AJAX endpoint,
// honeypot spam trap, identical payload keys, button states and status messages.
const ENQUIRY_EMAIL = process.env.NEXT_PUBLIC_ENQUIRY_EMAIL || "adil@oveeq.com";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // Like the original, the error message stays visible while a retry is being sent.
  const [hadError, setHadError] = useState(false);
  const needsRef = useRef<HTMLTextAreaElement>(null);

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
      _subject: "New website enquiry: " + field("First_Name").trim() + " " + field("Last_Name").trim(),
      _template: "table",
      _captcha: "false",
      First_Name: field("First_Name"),
      Last_Name: field("Last_Name"),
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
      setHadError(true);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="_honey"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />{" "}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">First Name *</label>
          <input className="form-input" type="text" name="First_Name" placeholder="Ahmed" required />
        </div>
        <div className="form-group">
          <label className="form-label">Last Name *</label>
          <input className="form-input" type="text" name="Last_Name" placeholder="Al-Rashidi" required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input className="form-input" type="email" name="Email_Address" placeholder="ahmed@company.com" required />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input className="form-input" type="tel" name="Phone_Number" placeholder="+966 5x xxx xxxx" />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Company Name *</label>
        <input className="form-input" type="text" name="Company_Name" placeholder="Your company" required />
      </div>
      <div className="form-group">
        <label className="form-label">Area of Interest</label>{" "}
        <select className="form-select" name="Area_of_Interest" defaultValue="">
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
      <div className="form-group">
        <label className="form-label">Tell Us About Your Needs *</label>
        <textarea
          className="form-textarea"
          name="Your_Needs"
          ref={needsRef}
          placeholder="Describe your current situation, challenges, and what you're hoping to achieve. The more context you share, the more useful our first conversation will be."
          required
        />
      </div>{" "}
      <button
        type="submit"
        className="form-submit"
        disabled={status === "sending" || status === "sent"}
        style={status === "sent" ? { background: "#16a34a", boxShadow: "0 6px 24px rgba(22,163,74,0.35)" } : undefined}
      >
        {status === "idle" && (
          <>
            Send Message <span style={{ fontSize: "16px", marginLeft: "4px" }}>→</span>
          </>
        )}
        {status === "sending" && "Sending…"}
        {status === "sent" && "Message Sent ✓"}
        {status === "error" && "Try Again: Send Message"}
      </button>{" "}
      <p className="form-note" id="form-status">
        {status === "sent" ? (
          "Thanks, your message is on its way. We respond within one business day."
        ) : hadError ? (
          <>
            Something went wrong sending this automatically. Please email us directly at{" "}
            <a href={"mailto:" + ENQUIRY_EMAIL}>{ENQUIRY_EMAIL}</a> and we&apos;ll pick it up from there.
          </>
        ) : (
          "We respond within one business day. Your information is kept confidential and never shared."
        )}
      </p>
    </form>
  );
}

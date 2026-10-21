"use client";

import { FormEvent, useState } from "react";
import { studio } from "@/lib/site";

const interests = [
  "Residential decoration",
  "Styling and installation",
  "Material direction",
  "Project accompaniment",
];

export default function InquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const interest = String(data.get("interest") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      `Interest: ${interest}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-line bg-ivory p-8 sm:p-10" role="status">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-stone">
          Message
        </p>
        <h2 className="mt-4 font-serif text-4xl text-ink">Your note is ready to send.</h2>
        <p className="mt-4 max-w-[36rem] text-base leading-relaxed text-muted">
          Your mail app should open with this message addressed to {studio.email}. If it does not, write to us directly and we will answer within two working days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-ivory p-8 sm:p-10" noValidate={false}>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block text-sm text-ink">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            className="field"
          />
        </label>
        <label className="block text-sm text-ink">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
          />
        </label>
        <label className="block text-sm text-ink">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className="field" />
        </label>
        <label className="block text-sm text-ink">
          Interest
          <select name="interest" required defaultValue={interests[0]} className="field">
            {interests.map((interest) => (
              <option key={interest}>{interest}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-8 block text-sm text-ink">
        About the project
        <textarea name="message" required rows={6} className="field resize-y" />
      </label>
      <button type="submit" className="btn mt-8">
        Send message
      </button>
    </form>
  );
}

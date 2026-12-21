"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { buildEnquiryMailto, type EnquiryMode } from "@/lib/enquiry";
import { isPlaceholder } from "@/lib/placeholders";
import { ENQUIRY_TOPICS, useSelectedTopic } from "./EnquiryProvider";

const MODES: { value: EnquiryMode; label: string }[] = [
  { value: "call", label: "Book a call" },
  { value: "quote", label: "Ask for a quote" },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1">
      <span className="text-xs font-bold tracking-[0.6px] uppercase">{label}</span>
      {children}
    </label>
  );
}

function Options({ values }: { values: string[] }) {
  return values.map((value) => <option key={value}>{value}</option>);
}

export function EnquiryForm() {
  const [mode, setMode] = useState<EnquiryMode>("call");
  const [status, setStatus] = useState("");
  const { topic, setTopic } = useSelectedTopic();
  const { email } = site.contact;
  const isCall = mode === "call";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPlaceholder(email)) {
      setStatus("This form is not connected yet: the contact email still has to be added.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const text = (field: string) => String(data.get(field) ?? "").trim();
    window.location.href = buildEnquiryMailto(email, {
      mode,
      name: text("name"),
      email: text("email"),
      topic,
      detail: text("detail"),
      message: text("message"),
    });
    setStatus(`Your email app should open with the message ready to send. If it doesn’t, write to ${email}.`);
  }

  return (
    <div className="min-w-0 rounded-sm bg-cream p-6 md:p-8 lg:col-span-7">
      <div role="group" aria-label="Type of enquiry" className="mb-6 flex flex-wrap gap-1 border-b border-line pb-4">
        {MODES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className="rounded-sm border border-line px-4 py-2 text-xs font-bold transition-colors aria-pressed:border-oxblood aria-pressed:bg-oxblood aria-pressed:text-cream"
          >
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <input name="name" type="text" required autoComplete="name" className="field" />
          </Field>
          <Field label="Email">
            <input name="email" type="email" required autoComplete="email" className="field" />
          </Field>
          <Field label="Interested in">
            <select value={topic} onChange={(event) => setTopic(event.target.value)} className="field">
              <Options values={ENQUIRY_TOPICS} />
            </select>
          </Field>
          <Field label={isCall ? "Preferred time" : "Budget"}>
            <select key={mode} name="detail" className="field">
              <Options values={isCall ? site.enquiry.callWindows : site.enquiry.budgets} />
            </select>
          </Field>
        </div>
        <Field label="Message">
          <textarea name="message" rows={3} placeholder="Tell me about your brand, role or idea" className="field" />
        </Field>
        <button
          type="submit"
          className="self-start rounded-sm bg-oxblood px-8 py-4 font-bold tracking-[0.5px] text-cream transition-colors hover:bg-oxblood-soft"
        >
          {isCall ? "Request a call" : "Request a quote"}
        </button>
        <p role="status">{status}</p>
      </form>
    </div>
  );
}

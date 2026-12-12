"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import {
  sendEnquiry,
  validateEnquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { ContactSuccess } from "./ContactSuccess";
import { ChipGroup, SelectField, TextAreaField, TextField } from "./fields";

type ContactFormProps = {
  needs: string[];
  budgets: string[];
  timelines: string[];
  email: string;
};

type Status = "idle" | "sending" | "failed" | "sent";

export function ContactForm({
  needs,
  budgets,
  timelines,
  email,
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const sending = status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget);
    const nextErrors = validateEnquiry(data);
    const [firstInvalid] = Object.keys(nextErrors);
    setErrors(nextErrors);

    if (firstInvalid) {
      setStatus("idle");
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    setStatus((await sendEnquiry(data)) ? "sent" : "failed");
  }

  function clearError(event: ChangeEvent<HTMLFormElement>) {
    const { name } = event.target;
    if (name in errors) setErrors({ ...errors, [name]: undefined });
  }

  function reset() {
    flushSync(() => setStatus("idle"));
    document.getElementById("name")?.focus();
  }

  if (status === "sent") return <ContactSuccess onReset={reset} />;

  return (
    <form
      noValidate
      aria-label="Project enquiry"
      onSubmit={handleSubmit}
      onChange={clearError}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="name"
          label="Name"
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
        />
      </div>
      <TextField
        name="website"
        label="Current website"
        optional
        inputMode="url"
        autoComplete="url"
        autoCapitalize="none"
        placeholder="example.com"
        error={errors.website}
      />
      <ChipGroup name="needs" legend="What do you need?" options={needs} />
      <div className="grid gap-6 sm:grid-cols-2">
        <SelectField name="budget" label="Budget" options={budgets} />
        <SelectField name="timeline" label="Timeline" options={timelines} />
      </div>
      <TextAreaField
        name="message"
        label="Message"
        placeholder="What should the site do, and what isn't working today?"
        error={errors.message}
      />
      <div aria-hidden className="absolute left-[-9999px]">
        <input name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="alert">
        {status === "failed" && (
          <p className="rounded-xl border border-danger px-4 py-3 text-[15px]">
            Your message wasn&apos;t sent. Please try again, or email me at{" "}
            <a href={`mailto:${email}`} className="text-accent underline">
              {email}
            </a>
            .
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-muted">Your details stay between us.</p>
        <Button type="submit" aria-disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}

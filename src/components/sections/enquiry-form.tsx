"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";

const labels = {
  name: "Full name",
  email: "Email",
  company: "Company name",
  service: "Required service",
  budget: "Estimated budget",
  timeline: "Project timeline",
  description: "Project description",
};

type FieldName = keyof typeof labels;
type Entry = Record<FieldName, string>;
type Errors = Partial<Entry>;
type Option = { value: string; label: string };

const fields = Object.keys(labels) as FieldName[];
const budgets = ["Under US$2,500", "US$2,500–5,000", "US$5,000–10,000", "US$10,000+", "Not sure yet"];
const timelines = ["Within a month", "1–3 months", "3+ months", "Flexible / exploring"];
const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function validate(entry: Entry): Errors {
  const errors: Errors = {};

  if (!entry.name) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) errors.email = "Enter a valid email address.";
  if (!entry.service) errors.service = "Choose the service you’re interested in.";
  if (!entry.budget) errors.budget = "Choose a budget range or select “Not sure yet”.";
  if (!entry.timeline) errors.timeline = "Choose a timeline.";
  if (!entry.description) errors.description = "Tell us a little about your project.";

  return errors;
}

function Field({ name, error, children }: { name: FieldName; error?: string; children: ReactNode }) {
  return (
    <div className={name === "description" ? "form-field form-field--full" : "form-field"}>
      <label htmlFor={name}>{labels[name]} {name === "company" && <span className="optional">(optional)</span>}</label>
      {children}
      {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

function SelectField({ name, placeholder, options, error, defaultValue = "" }: {
  name: "service" | "budget" | "timeline";
  placeholder: string;
  options: Option[];
  error?: string;
  defaultValue?: string;
}) {
  return (
    <Field name={name} error={error}>
      <div className="select-wrap">
        <select
          className="form-control"
          id={name}
          name={name}
          defaultValue={defaultValue}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
    </Field>
  );
}

export function EnquiryForm({ emailHref, serviceOptions, initialService }: {
  emailHref?: string;
  serviceOptions: Option[];
  initialService: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<{ subject: string; body: string }>();
  const [copyStatus, setCopyStatus] = useState("");
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const draftText = useRef<HTMLTextAreaElement>(null);
  const invalidField = useRef<FieldName | undefined>(undefined);

  useEffect(() => {
    if (draft) draftHeading.current?.focus();
  }, [draft]);

  useEffect(() => {
    if (!invalidField.current) return;
    document.getElementById(invalidField.current)?.focus();
    invalidField.current = undefined;
  }, [errors]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const entry = Object.fromEntries(fields.map((field) => [field, String(data.get(field) ?? "").trim()])) as Entry;
    const issues = validate(entry);
    invalidField.current = fields.find((field) => issues[field]);
    setErrors(issues);
    if (invalidField.current) return;

    const service = serviceOptions.find((option) => option.value === entry.service)?.label ?? entry.service;
    const subject = `Beyonex project enquiry — ${service}`;
    const body = [
      `Full name: ${entry.name}`,
      `Email: ${entry.email}`,
      ...(entry.company ? [`Company: ${entry.company}`] : []),
      `Service: ${service}`,
      `Estimated budget: ${entry.budget}`,
      `Timeline: ${entry.timeline}`,
      "",
      "Project description",
      entry.description.replace(/\r\n?/g, "\n"),
    ].join("\n").replace(/\p{Surrogate}/gu, "\uFFFD");
    setCopyStatus("");
    setDraft({ subject, body });
  }

  function handleEdit(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).name as FieldName;
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
    if (draft) setDraft(undefined);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`Subject: ${draft.subject}\n\n${draft.body}`);
      setCopyStatus("Draft copied.");
    } catch {
      draftText.current?.focus();
      draftText.current?.select();
      setCopyStatus("Draft selected. Use your device’s copy command.");
    }
  }

  const mailto = emailHref && draft
    ? `${emailHref}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body.replace(/\n/g, "\r\n"))}`
    : undefined;

  const describedBy = (field: FieldName) => errors[field] ? `${field}-error` : undefined;

  return (
    <div className="form-panel">
      <form method="post" noValidate onSubmit={submit} onChange={handleEdit} aria-describedby="draft-guidance">
        <noscript><p className="form-notice">Enable JavaScript to prepare an enquiry draft.</p></noscript>
        <fieldset disabled={!hydrated}>
          <legend className="sr-only">Project details</legend>
          <div className="form-grid">
            <Field name="name" error={errors.name}>
              <input className="form-control" id="name" name="name" autoComplete="name" maxLength={100} required aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} />
            </Field>
            <Field name="email" error={errors.email}>
              <input className="form-control" id="email" name="email" type="email" autoComplete="email" maxLength={254} required aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />
            </Field>
            <Field name="company">
              <input className="form-control" id="company" name="company" autoComplete="organization" maxLength={120} />
            </Field>
            <SelectField name="service" placeholder="Select a service" options={serviceOptions} error={errors.service} defaultValue={initialService} />
            <SelectField name="budget" placeholder="Select a range" options={budgets.map((value) => ({ value, label: value }))} error={errors.budget} />
            <SelectField name="timeline" placeholder="Select a timeline" options={timelines.map((value) => ({ value, label: value }))} error={errors.timeline} />
            <Field name="description" error={errors.description}>
              <textarea className="form-control" id="description" name="description" rows={5} maxLength={1500} required aria-invalid={Boolean(errors.description)} aria-describedby={describedBy("description")} placeholder="What would you like to build or improve?" />
            </Field>
          </div>
          <button className="button button--primary" type="submit">Prepare email draft</button>
        </fieldset>
      </form>
      {draft && (
        <section className="email-draft" aria-labelledby="email-draft-title">
          <h2 id="email-draft-title" ref={draftHeading} tabIndex={-1}>Your enquiry draft</h2>
          <p>{emailHref
            ? "Review the draft and send it from your email app when you’re ready."
            : "Review and copy the draft for when an enquiry address is available."}</p>
          <label className="sr-only" htmlFor="draft-text">Email draft</label>
          <textarea className="form-control" id="draft-text" ref={draftText} rows={8} readOnly value={`Subject: ${draft.subject}\n\n${draft.body}`} />
          <div className="button-row">
            {mailto && <a className="button button--primary" href={mailto}>Open in email app</a>}
            <button className="button button--secondary" type="button" onClick={copyDraft}>Copy draft</button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
        </section>
      )}
    </div>
  );
}

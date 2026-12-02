"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  budgetRanges, createEnquiryDraft, currencies, enquiryLabels, enquiryLimits,
  isCurrency, readEnquiry, timelines, validateEnquiry,
  type Currency, type EnquiryErrors, type EnquiryField, type EnquiryOption,
} from "@/lib/enquiry";

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function Field({ name, error, children }: { name: EnquiryField; error?: string; children: ReactNode }) {
  const optional = name === "company" || name === "phone";
  return (
    <div className={name === "description" ? "form-field form-field--full" : "form-field"}>
      <label htmlFor={name}>{enquiryLabels[name]} {optional && <span className="optional">(optional)</span>}</label>
      {children}
      {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

function SelectField({ name, placeholder, options, error, defaultValue = "", value, onChange }: {
  name: "service" | "currency" | "budget" | "timeline";
  placeholder?: string;
  options: readonly EnquiryOption[];
  error?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <Field name={name} error={error}>
      <div className="select-wrap">
        <select
          className="form-control"
          id={name}
          name={name}
          defaultValue={value === undefined ? defaultValue : undefined}
          value={value}
          onChange={onChange && ((event) => onChange(event.target.value))}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden="true" />
      </div>
    </Field>
  );
}

export function EnquiryForm({ emailHref, serviceOptions, initialService }: {
  emailHref?: string;
  serviceOptions: readonly EnquiryOption[];
  initialService: string;
}) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [currency, setCurrency] = useState<Currency>("INR");
  const [budget, setBudget] = useState("");
  const [draft, setDraft] = useState<ReturnType<typeof createEnquiryDraft>>();
  const [copyStatus, setCopyStatus] = useState("");
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const draftText = useRef<HTMLTextAreaElement>(null);
  const invalidField = useRef<EnquiryField | undefined>(undefined);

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
    const entry = readEnquiry(new FormData(event.currentTarget));
    const issues = validateEnquiry(entry, serviceOptions);
    invalidField.current = (Object.keys(issues) as EnquiryField[]).find((field) => issues[field]);
    setErrors(issues);
    if (invalidField.current) return;

    const service = serviceOptions.find((option) => option.value === entry.service)?.label ?? entry.service;
    setCopyStatus("");
    setDraft(createEnquiryDraft(entry, service));
  }

  function changeCurrency(value: string) {
    if (!isCurrency(value)) return;
    setCurrency(value);
    setBudget("");
  }

  function handleEdit(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).name as EnquiryField;
    setErrors((current) => {
      if (name === "currency" && current.budget) return { ...current, currency: undefined, budget: undefined };
      return current[name] ? { ...current, [name]: undefined } : current;
    });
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

  const describedBy = (field: EnquiryField) => errors[field] ? `${field}-error` : undefined;

  return (
    <div className="form-panel">
      <form method="post" noValidate onSubmit={submit} onChange={handleEdit} aria-describedby="draft-guidance">
        <noscript><p className="form-notice">Enable JavaScript to prepare an enquiry draft.</p></noscript>
        <fieldset disabled={!hydrated}>
          <legend className="sr-only">Project details</legend>
          <div className="form-grid">
            <Field name="name" error={errors.name}>
              <input className="form-control" id="name" name="name" autoComplete="name" maxLength={enquiryLimits.name} required aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} />
            </Field>
            <Field name="email" error={errors.email}>
              <input className="form-control" id="email" name="email" type="email" autoComplete="email" maxLength={enquiryLimits.email} required aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} />
            </Field>
            <Field name="company" error={errors.company}>
              <input className="form-control" id="company" name="company" autoComplete="organization" maxLength={enquiryLimits.company} aria-invalid={Boolean(errors.company)} aria-describedby={describedBy("company")} />
            </Field>
            <Field name="phone" error={errors.phone}>
              <input className="form-control" id="phone" name="phone" type="tel" autoComplete="tel" maxLength={enquiryLimits.phone} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />
            </Field>
            <SelectField name="service" placeholder="Select a service" options={serviceOptions} error={errors.service} defaultValue={initialService} />
            <SelectField name="timeline" placeholder="Select a timeline" options={timelines.map((value) => ({ value, label: value }))} error={errors.timeline} />
            <SelectField name="currency" options={currencies.map((value) => ({ value, label: value }))} error={errors.currency} value={currency} onChange={changeCurrency} />
            <SelectField name="budget" placeholder="Select a range" options={budgetRanges[currency].map((value) => ({ value, label: value }))} error={errors.budget} value={budget} onChange={setBudget} />
            <Field name="description" error={errors.description}>
              <textarea className="form-control" id="description" name="description" rows={5} maxLength={enquiryLimits.description} required aria-invalid={Boolean(errors.description)} aria-describedby={describedBy("description")} placeholder="What would you like to build or improve?" />
            </Field>
          </div>
          <button className="button button--primary" type="submit">Prepare email draft</button>
        </fieldset>
      </form>
      <p className="form-privacy">Drafts are prepared in your browser. <Link className="privacy-link" href="/privacy">Privacy</Link></p>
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

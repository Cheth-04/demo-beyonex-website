export const enquiryLabels = {
  name: "Full name",
  email: "Email",
  company: "Company name",
  phone: "Phone or WhatsApp number",
  service: "Required service",
  timeline: "Project timeline",
  currency: "Currency",
  budget: "Estimated budget",
  description: "Project description",
};

export type EnquiryField = keyof typeof enquiryLabels;
export type EnquiryInput = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<EnquiryInput>;
export type EnquiryOption = { value: string; label: string };

export const enquiryLimits = { name: 100, email: 254, company: 120, phone: 40, description: 1500 };
const fields = Object.keys(enquiryLabels) as EnquiryField[];
const limitedFields = Object.keys(enquiryLimits) as (keyof typeof enquiryLimits)[];

export const currencies = ["INR", "USD"] as const;
export type Currency = (typeof currencies)[number];

export const budgetRanges: Record<Currency, readonly string[]> = {
  INR: ["Under ₹5,000", "₹5,000–₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "Above ₹1,00,000", "Not sure yet"],
  USD: ["Under $100", "$100–$250", "$250–$500", "$500–$1,000", "$1,000–$2,500", "Above $2,500", "Not sure yet"],
};

export const timelines = [
  "As soon as possible", "Within 1 week", "Within 2 weeks", "Within 1 month", "Flexible / exploring",
];

export function isCurrency(value: string): value is Currency {
  return currencies.some((currency) => currency === value);
}

export function readEnquiry(data: FormData): EnquiryInput {
  return Object.fromEntries(fields.map((field) => {
    const value = data.get(field);
    return [field, typeof value === "string" ? value.trim() : ""];
  })) as EnquiryInput;
}

export function validateEnquiry(entry: EnquiryInput, serviceOptions: readonly EnquiryOption[]): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!entry.name) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) errors.email = "Enter a valid email address.";
  if (entry.phone && (!/^\+?[\d\s().-]+$/.test(entry.phone) || !/^\d{7,15}$/.test(entry.phone.replace(/\D/g, "")))) {
    errors.phone = "Enter a phone number with 7 to 15 digits, or leave this field blank.";
  }
  if (!serviceOptions.some(({ value }) => value === entry.service)) errors.service = "Choose the service you’re interested in.";
  if (!timelines.includes(entry.timeline)) errors.timeline = "Choose a timeline.";
  if (!isCurrency(entry.currency)) {
    errors.currency = "Choose INR or USD.";
  } else if (!budgetRanges[entry.currency].includes(entry.budget)) {
    errors.budget = "Choose a budget range or select “Not sure yet”.";
  }
  if (!entry.description) errors.description = "Tell us a little about your project.";

  for (const field of limitedFields) {
    if (entry[field].length > enquiryLimits[field]) {
      errors[field] = `Use ${enquiryLimits[field]} characters or fewer.`;
    }
  }

  return errors;
}

export function createEnquiryDraft(entry: EnquiryInput, serviceLabel: string) {
  const subject = `Beyonex project enquiry — ${serviceLabel}`;
  const body = [
    `Full name: ${entry.name}`,
    `Email: ${entry.email}`,
    ...(entry.company ? [`Company: ${entry.company}`] : []),
    ...(entry.phone ? [`Phone or WhatsApp: ${entry.phone}`] : []),
    `Service: ${serviceLabel}`,
    `Currency: ${entry.currency}`,
    `Estimated budget: ${entry.budget}`,
    `Timeline: ${entry.timeline}`,
    "",
    "Project description",
    entry.description.replace(/\r\n?/g, "\n"),
  ].join("\n").replace(/\p{Surrogate}/gu, "\uFFFD");

  return { subject, body };
}

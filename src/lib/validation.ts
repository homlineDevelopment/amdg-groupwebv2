/**
 * Shared validation for public forms. Imported by the client forms (for
 * instant feedback) and by the API route (the authoritative check).
 * Pure functions only, so this module is safe on server and client.
 */

export type FieldErrors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

export interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

export interface IssueInput {
  name: string;
  mobile: string;
  issue: string;
}

export interface ApplicationInput {
  name: string;
  address: string;
  mobile: string;
  email: string;
  qualification: string;
  dateOfBirth: string;
  district: string;
  skills: string;
}

const clean = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

export function validateEnquiry(raw: Partial<Record<keyof EnquiryInput, unknown>>): {
  data: EnquiryInput | null;
  errors: FieldErrors;
} {
  const data: EnquiryInput = {
    name: clean(raw.name),
    email: clean(raw.email),
    phone: clean(raw.phone),
    enquiryType: clean(raw.enquiryType),
    message: clean(raw.message),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = "Please enter a valid email.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!data.enquiryType) errors.enquiryType = "Please choose an enquiry type.";
  if (data.message.length < 10 || data.message.length > 2000) errors.message = "Message should be 10 to 2000 characters.";
  return { data: Object.keys(errors).length ? null : data, errors };
}

export function validateIssue(raw: Partial<Record<keyof IssueInput, unknown>>): {
  data: IssueInput | null;
  errors: FieldErrors;
} {
  const data: IssueInput = {
    name: clean(raw.name),
    mobile: clean(raw.mobile),
    issue: clean(raw.issue),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name.";
  if (!PHONE_RE.test(data.mobile)) errors.mobile = "Please enter a valid mobile number.";
  if (data.issue.length < 10 || data.issue.length > 2000) errors.issue = "Describe the issue in 10 to 2000 characters.";
  return { data: Object.keys(errors).length ? null : data, errors };
}

export function validateApplication(raw: Partial<Record<keyof ApplicationInput, unknown>>): {
  data: ApplicationInput | null;
  errors: FieldErrors;
} {
  const data: ApplicationInput = {
    name: clean(raw.name),
    address: clean(raw.address),
    mobile: clean(raw.mobile),
    email: clean(raw.email),
    qualification: clean(raw.qualification),
    dateOfBirth: clean(raw.dateOfBirth),
    district: clean(raw.district),
    skills: clean(raw.skills),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2 || data.name.length > 100) errors.name = "Please enter your name.";
  if (data.address.length < 5 || data.address.length > 300) errors.address = "Please enter your address.";
  if (!PHONE_RE.test(data.mobile)) errors.mobile = "Please enter a valid mobile number.";
  if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = "Please enter a valid email.";
  if (data.qualification.length < 2) errors.qualification = "Please enter your qualification.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dateOfBirth)) errors.dateOfBirth = "Please enter a valid date.";
  if (data.district.length < 2) errors.district = "Please enter your district.";
  if (data.skills.length < 2 || data.skills.length > 1000) errors.skills = "Please list your skills.";
  return { data: Object.keys(errors).length ? null : data, errors };
}

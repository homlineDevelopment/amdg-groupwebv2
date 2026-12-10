/** `tel:` link for a display phone number ("+91 85905 27277" -> "tel:+918590527277"). */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

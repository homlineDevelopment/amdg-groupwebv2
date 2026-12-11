/** `tel:` link for a display phone number ("+91 85905 27277" -> "tel:+918590527277"). */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

/** Google Maps search link for an address (opens the Maps app on phones; no API key needed). */
export const mapsSearchUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/**
 * Brand symbols for social and chat links (WhatsApp, Facebook, Instagram,
 * LinkedIn, YouTube). Decorative: the surrounding link carries the accessible
 * name. Returns null for an unknown label so callers can fall back to text.
 */

const filled: Record<string, string> = {
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z",
  facebook:
    "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z",
  youtube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z",
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
};

export default function SocialIcon({
  label,
  className = "h-5 w-5",
  brandGradient = false,
  gradientId = "instagram-brand-gradient",
}: {
  label: string;
  className?: string;
  /** Instagram only: draw the symbol in Instagram's own yellow-pink-purple gradient instead of currentColor. */
  brandGradient?: boolean;
  /** SVG ids are page-wide: pass a unique one when the icon is rendered more than once. */
  gradientId?: string;
}) {
  const key = label.trim().toLowerCase();
  if (key === "instagram") {
    const paint = brandGradient ? `url(#${gradientId})` : "currentColor";
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke={paint} strokeWidth={brandGradient ? 2.4 : 2}>
        {brandGradient && (
          <defs>
            {/* One continuous top-to-bottom gradient across the whole symbol, like the official icon. */}
            <linearGradient id={gradientId}gradientUnits="userSpaceOnUse" x1="12" y1="1.5" x2="12" y2="22.5">
              <stop offset="0" stopColor="#7a2ec0" />
              <stop offset="0.45" stopColor="#c2177a" />
              <stop offset="0.75" stopColor="#d9534a" />
              <stop offset="1" stopColor="#f0a53b" />
            </linearGradient>
          </defs>
        )}
        <rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5.6" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="17.5" cy="6.5" r={brandGradient ? 1.45 : 1.1} fill={paint} stroke="none" />
      </svg>
    );
  }
  const d = filled[key];
  if (!d) return null;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d={d} />
    </svg>
  );
}

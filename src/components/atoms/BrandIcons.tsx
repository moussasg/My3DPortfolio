/** Small brand logos (24 × 24), drawn in the current text colour. Decorative: the link around them has the name. */
type TIcon = { className?: string };

export const FacebookIcon = ({ className = "" }: TIcon) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M14 8.2h2.9V4.6h-3c-3 0-4.6 1.9-4.6 4.8V11H7v3.5h2.3V22h3.8v-7.5h2.9l.5-3.5h-3.4V9.4c0-.8.3-1.2.9-1.2z" />
  </svg>
);

export const TikTokIcon = ({ className = "" }: TIcon) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M16.6 2h-3.5v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.4 6.4 0 1 0 5.5 6.4V8.6a8 8 0 0 0 4.4 1.4V6.5A4.5 4.5 0 0 1 16.6 2z" />
  </svg>
);

/** Camera outline: a rounded square, the lens, and the small flash dot. */
export const InstagramIcon = ({ className = "" }: TIcon) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

/** YouTube play button inside a rounded rectangle. */
export const YouTubeIcon = ({ className = "" }: TIcon) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5.5" width="18" height="13" rx="4" />
    <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
  </svg>
);

/** Speech bubble with a phone: the WhatsApp mark. */
export const WhatsAppIcon = ({ className = "" }: TIcon) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M8.7 7.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2 0 .5-.1.7l-.6.7c-.1.2-.2.4 0 .6.8 1.3 1.8 2.3 3.2 3 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.8.8c.3.1.4.3.4.6v.4c0 .7-.6 1.4-1.3 1.6-1 .3-2.5.1-4.4-1.1-1.6-1-3-2.7-3.6-4.2-.5-1.3-.3-2.5 0-3.8z"
      fill="currentColor"
    />
  </svg>
);

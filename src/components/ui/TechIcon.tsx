// Inline SVG marks so chips and the hero strip need no network requests and no
// icon dependency. Unknown names render nothing, so callers can pass any string.
// Monochrome marks (Next.js, Expo) use fill-fg / fill-bg so they invert with the
// theme - a hardcoded black disc disappears into the dark background.
export function TechIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  // "Shopify Hydrogen" and friends should still show their parent platform's mark
  const key = name === "Shopify Hydrogen" ? "Shopify" : name;

  switch (key) {
    case "React":
      return (
        <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" fill="none" stroke="#61DAFB" strokeWidth="1.1">
          <ellipse rx="10" ry="4.2" />
          <ellipse rx="10" ry="4.2" transform="rotate(60)" />
          <ellipse rx="10" ry="4.2" transform="rotate(120)" />
          <circle r="1.8" fill="#61DAFB" stroke="none" />
        </svg>
      );
    case "React Native":
      // Same atom as React, in the platform's lighter blue
      return (
        <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" fill="none" stroke="#7DE3FF" strokeWidth="1.1">
          <ellipse rx="10" ry="4.2" />
          <ellipse rx="10" ry="4.2" transform="rotate(60)" />
          <ellipse rx="10" ry="4.2" transform="rotate(120)" />
          <circle r="1.8" fill="#7DE3FF" stroke="none" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="11" className="fill-fg" />
          <path d="M8.5 16V8l7 8V8" fill="none" className="stroke-bg" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Shopify":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="#5E8E3E" strokeWidth="1.6" />
          <path d="M6 8h12l1 12H5L6 8z" fill="#95BF47" />
          <text x="12" y="17" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">S</text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <text x="12" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">TS</text>
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 1.6 21.4 7v10L12 22.4 2.6 17V7L12 1.6z" fill="#539E43" />
          <path d="M12 7.6v8.8M12 16.4c-2 0-2.6-.9-2.6-2M15 9.4c-.6-.5-1.6-.8-2.8-.8-2 0-2.8.7-2.8 1.7 0 2.4 5.8.8 5.8 3.3 0 1.1-1 1.8-3 1.8" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.2 17.4 6.6 2.9c.1-.6.9-.7 1.2-.2l2.4 4.5-5.9 10.2z" fill="#FFC24A" />
          <path d="m4.2 17.4 8-15.9c.3-.6 1.1-.5 1.3.1l1.8 5.6-11.1 10.2z" fill="#FFA712" />
          <path d="M4.2 17.4 15.4 6.2l4 11.2-7.4 4.2c-.4.2-.9.2-1.3 0l-6.5-4.2z" fill="#F4BD62" />
          <path d="M4.2 17.4 19.4 17.4l-7.4 4.2c-.4.2-.9.2-1.3 0l-6.5-4.2z" fill="#F6820C" />
        </svg>
      );
    case "Tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 6.4c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1zM7 12.4c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-1-1-2.1-2.1-4.6-2.1z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "Expo":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="11" className="fill-fg" />
          <path d="M12 6.6 17.9 16c.3.5-.3 1.1-.8.7L12 12.9 6.9 16.7c-.5.4-1.1-.2-.8-.7L12 6.6z" className="fill-bg" />
        </svg>
      );
    default:
      return null;
  }
}

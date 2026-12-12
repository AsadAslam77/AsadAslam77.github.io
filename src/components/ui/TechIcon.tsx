export function TechIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" fill="none" stroke="#61DAFB" strokeWidth="1.1">
          <ellipse rx="10" ry="4.2" />
          <ellipse rx="10" ry="4.2" transform="rotate(60)" />
          <ellipse rx="10" ry="4.2" transform="rotate(120)" />
          <circle r="1.8" fill="#61DAFB" stroke="none" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#000" stroke="#fff" strokeOpacity=".35" />
          <path d="M8.5 16V8l7 8V8" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
    default:
      return null;
  }
}
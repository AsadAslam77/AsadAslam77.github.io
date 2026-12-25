type Props = {
  children: React.ReactNode;
  /** Staggers this block slightly later than its neighbour. */
  delay?: number;
  /** How far the block rises as it reveals, in px. */
  y?: number;
  className?: string;
};

// Scroll reveal, done entirely in CSS (see `.reveal` in globals.css).
//
// This used to be a Framer Motion `whileInView` client component. That shipped
// `style="opacity:0"` into the static HTML, so every wrapped block - the Work,
// Services and About headings among them - stayed invisible until the React
// bundle downloaded, hydrated and ran an IntersectionObserver. On a slow
// connection the bundle competes with the page images, so headings appeared
// long after the content around them, and the About section often never showed.
//
// Now the markup is visible as soon as the HTML paints and the animation is
// pure enhancement: no JS, no hydration, nothing to wait for.
export default function RevealOnView({ children, delay = 0, y = 18, className = "" }: Props) {
  const style = {
    "--reveal-y": `${y}px`,
    // A time delay means nothing on a scroll timeline, so the old `delay` prop
    // becomes a small offset into the scroll range instead - same staggering.
    "--reveal-shift": `${Math.min(Math.max(delay, 0), 0.5) * 30}%`,
  } as React.CSSProperties;

  return (
    <div className={className ? `reveal ${className}` : "reveal"} style={style}>
      {children}
    </div>
  );
}

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

// Reusable Framer-style scroll reveal for any section, card, or heading
export function ScrollReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ScrollBridge() {
  // Bridge Lenis scroll events to native window scroll events so the app's
  // scroll-driven UI (nav, dials, horizontal courses) keeps updating.
  // Only dispatch when the scroll position actually changed, to avoid firing
  // a synthetic scroll event on every animation frame while idle.
  const lastScrollRef = useRef(-1);
  useLenis((lenis) => {
    if (lenis.scroll === lastScrollRef.current) return;
    lastScrollRef.current = lenis.scroll;
    window.dispatchEvent(new Event('scroll'));
  });
  return null;
}

// ReactLenis-based smooth scroll wrapper (tutorial-style)
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        anchors: true,
      }}
    >
      <ScrollBridge />
      {children}
    </ReactLenis>
  );
}

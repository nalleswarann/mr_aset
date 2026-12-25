import { useRef, type CSSProperties, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react';

/**
 * Extra motion helpers used with SmoothScrollProvider / ScrollReveal:
 * - Stagger / StaggerItem: parent-driven list reveals with whileInView.
 * - Parallax: subtle scroll-linked vertical drift.
 *
 * All motion uses transform and opacity only. Every helper renders a plain
 * static element when the user prefers reduced motion.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.25 } as const;

type Tag = 'div' | 'span' | 'p' | 'li' | 'ul';

const MOTION_TAGS = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
};

interface BaseProps {
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/* ---------------- Stagger (container + items) ---------------- */

interface StaggerProps extends BaseProps {
  stagger?: number;
  amount?: number;
}

export function Stagger({
  as = 'div',
  className,
  style,
  children,
  stagger = 0.09,
  amount = 0.2,
}: StaggerProps) {
  const reduced = useReducedMotion();
  const Plain = as;
  const M = MOTION_TAGS[as] as unknown as typeof motion.div;

  if (reduced) {
    return (
      <Plain className={className} style={style}>
        {children}
      </Plain>
    );
  }

  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: 0.04 } },
  };

  return (
    <M
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ ...VIEWPORT, amount }}
    >
      {children}
    </M>
  );
}

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export function StaggerItem({ as = 'div', className, style, children }: BaseProps) {
  const reduced = useReducedMotion();
  const Plain = as;
  const M = MOTION_TAGS[as] as unknown as typeof motion.div;

  if (reduced) {
    return (
      <Plain className={className} style={style}>
        {children}
      </Plain>
    );
  }

  return (
    <M
      className={className}
      style={{ ...style, willChange: 'transform, opacity' }}
      variants={ITEM_VARIANTS}
    >
      {children}
    </M>
  );
}

/* ---------------- Scroll parallax ---------------- */

interface ParallaxProps extends BaseProps {
  /** Total travel in px: +distance at entry, -distance at exit. */
  distance?: number;
}

export function Parallax({ className, style, children, distance = 24 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  if (reduced) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, y, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  );
}

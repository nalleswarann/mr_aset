import React from 'react';
import { motion, type HTMLMotionProps, type Variants } from 'framer-motion';

export const TYPOGRAPHY_EASE = [0.22, 1, 0.36, 1] as const;

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

const motionTags: Record<HeadingTag, React.ElementType> = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
};

export interface MotionHeadingProps extends HTMLMotionProps<'h1'> {
  as?: HeadingTag;
  eyebrow?: string;
  children: React.ReactNode;
}

const groupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: TYPOGRAPHY_EASE },
  },
};

const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: TYPOGRAPHY_EASE },
  },
};

export function MotionHeading({
  as = 'h2',
  eyebrow,
  children,
  className,
  ...props
}: MotionHeadingProps) {
  const Tag = motionTags[as];
  const isHero = as === 'h1';
  const itemVariants = isHero ? heroItemVariants : sectionItemVariants;

  const animationProps = isHero
    ? { initial: 'hidden', animate: 'visible' }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 'some' as const },
      };

  if (eyebrow) {
    return (
      <motion.div
        variants={groupVariants}
        {...animationProps}
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        <motion.span className="eyebrow" variants={itemVariants}>
          {eyebrow}
        </motion.span>
        <Tag
          className={className}
          variants={itemVariants}
          style={isHero ? undefined : { marginTop: 0 }}
          {...props}
        >
          {children}
        </Tag>
      </motion.div>
    );
  }

  return (
    <Tag
      className={className}
      variants={itemVariants}
      {...animationProps}
      {...props}
    >
      {children}
    </Tag>
  );
}
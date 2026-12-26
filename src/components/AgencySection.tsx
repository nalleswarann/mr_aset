import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Dark, warm hero-style banner right after the video hero.
 * Pinned on scroll: the photo slowly zooms out while the fashion hook shows.
 * Kicker, title and text fade in one after another as the section enters,
 * then stay readable while the section is pinned.
 */
export function AgencySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Pin progress: 0 when the sticky stage locks, 1 when it unlocks.
  const { scrollYProgress: pinProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Entrance progress: 0 when the section top reaches the screen bottom,
  // 1 when the section top reaches 45% of the screen height (before pinning).
  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.45'],
  });

  const mediaScale = useTransform(pinProgress, [0, 1], [1.14, 1]);
  const mediaY = useTransform(pinProgress, [0, 1], ['-3%', '3%']);
  const glowOpacity = useTransform(pinProgress, [0, 1], [0.55, 1]);

  const kickerOpacity = useTransform(enterProgress, [0, 0.45], [0, 1]);
  const kickerY = useTransform(enterProgress, [0, 0.45], [26, 0]);
  const titleOpacity = useTransform(enterProgress, [0.08, 0.6], [0, 1]);
  const titleY = useTransform(enterProgress, [0.08, 0.6], [42, 0]);
  const textOpacity = useTransform(enterProgress, [0.2, 0.8], [0, 1]);
  const textY = useTransform(enterProgress, [0.2, 0.8], [30, 0]);

  return (
    <section ref={sectionRef} className="agency-section" aria-label="Fashion">
      <div className="agency-sticky">
        <motion.div
          className="agency-media"
          style={reduced ? undefined : { scale: mediaScale, y: mediaY }}
          aria-hidden="true"
        >
          <img src="/agency-crowned.webp" alt="" />
        </motion.div>
        <div className="agency-shade" aria-hidden="true" />
        <motion.div
          className="agency-glow"
          style={reduced ? undefined : { opacity: glowOpacity }}
          aria-hidden="true"
        />
        <div className="agency-content">
          <div className="agency-copy">
            <motion.p
              className="agency-kicker"
              style={reduced ? undefined : { opacity: kickerOpacity, y: kickerY }}
            >
              India’s Emerging Fashion Institute
            </motion.p>
            <motion.h2
              className="agency-title"
              style={reduced ? undefined : { opacity: titleOpacity, y: titleY }}
            >
              Launching B.F.Tech –
              <br />{' '}
              build <span className="title-amber">Bachelor of Fashion Technology</span>
            </motion.h2>
            <motion.p
              className="agency-text"
              style={reduced ? undefined : { opacity: textOpacity, y: textY }}
            >
              Explore creative possibilities and build your fashion career with our B.F.Tech programme.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

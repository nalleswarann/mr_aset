import { useCallback, useEffect, useRef, useState } from 'react';

interface Testimonial {
  name: string;
  role: string;
  meta: string;
  img: string;
  quote: string;
  body: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Behindwoods Esteemed Speaker Award',
    role: 'Recognition & Honour',
    meta: 'Leadership & Industry Voice',
    img: '/course-2.jpg',
    quote:
      'Recognised by Behindwoods for impactful leadership and contribution to aviation and fashion education.',
    body:
      'Our academy leadership was honoured on a prestigious stage for mentoring the next generation of confident professionals across aviation, hospitality, and fashion technology.',
  },
  {
    name: 'Miss Universe India 2023 Event',
    role: 'National Fashion Milestone',
    meta: 'Pageant & Runway Association',
    img: '/fashion/look-04.jpg',
    quote:
      'Showcasing poise, confidence, and couture styling excellence at the Miss Universe India 2023 event.',
    body:
      'Our fashion & grooming community gained national exposure through real backstage, ramp walk, and styling experiences aligned with international pageant standards.',
  },
  {
    name: 'Miss World Event',
    role: 'Global Stage Presence',
    meta: 'International Fashion & Poise',
    img: '/fashion/look-15.jpg',
    quote:
      'Representing excellence in presentation, styling, and international stage presence at the Miss World event.',
    body:
      'Events of global stature inspire our students to elevate their grooming, communication, and portfolio standards beyond the classroom.',
  },
  {
    name: 'With Miss Universe 2020 3rd Runner Up',
    role: 'Celebrity Mentorship',
    meta: 'Fashion & Pageant Collaboration',
    img: '/grooming-studio.jpg',
    quote:
      'A proud moment alongside the Miss Universe 2020 3rd Runner Up, inspiring aspiring models and stylists.',
    body:
      'Direct interaction with global pageant icons gives our students rare insights into stage confidence, personal branding, and high-fashion editorial careers.',
  },
  {
    name: 'Union Aviation Minister LOI for ASET Flying School',
    role: 'Historic Aviation Milestone',
    meta: 'ASET Flying School · DGCA Pathway',
    img: '/admissions-open.jpg',
    quote:
      'Letter of Intent from the Union Aviation Minister strengthening pilot training pathways with ASET Flying School.',
    body:
      'This landmark recognition reinforces our commitment to structured DGCA ground academy training, flight readiness, and world-class aviation careers in India.',
  },
];

const AUTOPLAY_MS = 5200;

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (next: number) => {
      setActive(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (paused) return;

    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((prev) => (prev + 1) % count);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [paused, count]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section id="testimonials" className="tst-section" aria-label="Student testimonials">
      <div className="tst-glow" aria-hidden="true" />

      <div className="tst-container">
        <div
          className="tst-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="Student testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="tst-track">
            {TESTIMONIALS.map((t, i) => {
              const isActive = i === active;
              return (
                <article
                  key={t.name}
                  className={`tst-card${isActive ? ' is-active' : ''}`}
                  aria-hidden={!isActive}
                  aria-roledescription="slide"
                  aria-label={`Testimonial ${i + 1} of ${count}`}
                >
                  <div className="tst-card-glow" aria-hidden="true" />

                  <div className="tst-top">
                    <span className="tst-kicker">Honours &amp; Milestones</span>
                    <span className="tst-index">{String(i + 1).padStart(3, '0')}</span>
                  </div>

                  <div className="tst-body">
                    <div className="tst-left">
                      <div className="tst-person">
                        <div className="tst-avatar">
                          <img src={t.img} alt={t.name} loading="lazy" />
                        </div>
                        <div className="tst-who">
                          <h3 className="tst-name">{t.name}</h3>
                          <span className="tst-role">({t.role})</span>
                          <span className="tst-meta">{t.meta}</span>
                        </div>
                      </div>

                      <span className="tst-brand">MR INTERNATIONAL</span>
                    </div>

                    <div className="tst-quote">
                      <p className="tst-quote-main">{t.quote}</p>
                      <p className="tst-quote-sub">{t.body}</p>
                      <span className="tst-thanks">Thanks.</span>
                    </div>
                  </div>

                  <svg
                    className="tst-marks"
                    viewBox="0 0 130 92"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M10 0 H48 a10 10 0 0 1 10 10 V88 L34 50 H10 A10 10 0 0 1 0 40 V10 A10 10 0 0 1 10 0 Z" />
                    <path d="M82 0 H120 a10 10 0 0 1 10 10 V88 L106 50 H82 A10 10 0 0 1 72 40 V10 A10 10 0 0 1 82 0 Z" />
                  </svg>
                </article>
              );
            })}
          </div>

          <div className="tst-controls">
            <button
              type="button"
              className="tst-arrow"
              onClick={() => go(active - 1)}
              aria-label="Previous testimonial"
            >
              ←
            </button>

            <div className="tst-dots">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  className={`tst-dot${i === active ? ' is-active' : ''}`}
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1} of ${count}`}
                  aria-current={i === active ? 'true' : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="tst-arrow"
              onClick={() => go(active + 1)}
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    name: 'Priya Nair',
    role: 'Cabin Crew, IndiGo',
    meta: 'Cabin Crew Training · Batch 2025',
    img: '/grooming-studio.jpg',
    quote:
      'The grooming and interview coaching gave me real confidence. I walked into my airline interview prepared for every round.',
    body:
      'From mock interviews to grooming drills, every class felt like the real airline floor. The trainers corrected small details until they became natural habits. I got my first offer within weeks of finishing the course.',
  },
  {
    name: 'Arjun Mehta',
    role: 'CPL Ground Student',
    meta: 'DGCA Ground Academy · Chennai',
    img: '/course-1.jpg',
    quote:
      'Air Navigation and Meteorology became simple here. I cleared my DGCA papers with strong scores on the first try.',
    body:
      'The faculty broke each subject into clear, practical lessons. Weekly mock tests showed me exactly where I stood. The study material and doubt sessions kept me on track from day one.',
  },
  {
    name: 'Kavya Reddy',
    role: 'Fashion Stylist',
    meta: 'Fashion & Styling · University-Approved',
    img: '/fashion/look-05.jpg',
    quote:
      'I learned styling, draping and portfolio building with real hands-on projects. My portfolio got me my first styling job.',
    body:
      'Every module was practical. We styled real shoots, worked with real models and built a portfolio that I could show clients. The mentors pushed me to find my own style voice.',
  },
  {
    name: 'Mohammed Faizal',
    role: 'Airport Operations',
    meta: 'Industry-Integrated MBA · Batch 2025',
    img: '/course-3.jpg',
    quote:
      'The MBA programme connected classroom theory to real airport operations. I understood the business side of aviation.',
    body:
      'Case studies, industry visits and live projects made the concepts stick. The placement team prepared me for interviews and connected me with employers across Chennai.',
  },
  {
    name: 'Sneha Iyer',
    role: 'Cabin Crew, Air India',
    meta: 'Cabin Crew Training · Batch 2024',
    img: '/fashion-model-suit.png',
    quote:
      'I started nervous and unsure. Today I work with an international carrier. This academy shaped my whole journey.',
    body:
      'Each day of training built my poise and presence. Safety drills, hospitality practice and personal interview coaching made the difference. I am grateful for the discipline I learned here.',
  },
  {
    name: 'Divya Krishnan',
    role: 'Fashion Entrepreneur',
    meta: 'Fashion & Styling · Batch 2024',
    img: '/course-2.jpg',
    quote:
      'The fashion programme taught me design, fabric and business. I now run my own small label in Chennai.',
    body:
      'We worked on live garment projects from sketch to finished piece. The feedback from mentors was honest and useful. It gave me the courage to start my own studio.',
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
                    <span className="tst-kicker">Student Testimonial</span>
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

                      <span className="tst-brand">MRASET.IN</span>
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

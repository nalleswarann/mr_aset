import { useEffect, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { COURSES_DATA, FACILITIES_DATA } from './data/courses';
import { SITE_ROUTES, SubPageView } from './components/SubPageView';
import { AgencySection } from './components/AgencySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Parallax, Stagger, StaggerItem } from './components/ScrollFX';
import { ScrollReveal, SmoothScrollProvider } from './components/SmoothScroll';
import './App.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Aviation', href: '#programmes' },
  { label: 'Fashion', href: '#fashion-couture' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const GATES = [
  {
    num: '01',
    kicker: 'PROGRAMMES',
    title: 'Cabin Crew Training',
    desc: '',
    gate: 'Gate 01 · CABIN',
    variant: 'card-accent',
    img: '/course-2.jpg',
  },
  {
    num: '02',
    kicker: 'PROGRAMMES',
    title: 'Commercial Pilot Licence (CPL)',
    desc: '',
    gate: 'Gate 02 · DGCA',
    variant: 'card-dark',
    img: '/course-1.jpg',
  },
  {
    num: '03',
    kicker: 'CAMPUS',
    title: 'Chennai',
    desc: '',
    gate: 'Gate 03 · MAA',
    variant: 'card-light',
    img: '/course-3.jpg',
  },
  {
    num: '04',
    kicker: 'ADMISSIONS',
    title: 'Admissions Open',
    desc: '',
    gate: 'Gate 04 · NOW BOARDING',
    variant: 'card-dark',
    img: '/admissions-open.jpg',
  },
];

const SCHOOL_STATS = [
  {
    pct: '88%',
    desc: 'Aviation and fashion students train in live cabins, labs and design studios from the first semester.',
    tag: 'Hands-On Training',
  },
  {
    pct: '64%',
    desc: 'Cabin crew, pilot and fashion students learn grooming, etiquette and ramp walk from working professionals.',
    tag: 'Industry Mentors',
  },
  {
    pct: '75%',
    desc: 'Students get interview practice, portfolio reviews and placement drives with airlines and fashion labels.',
    tag: 'Career Support',
  },
];

const AVIATION_STATS = [
  {
    pct: '92%',
    desc: 'Cabin crew students practise safety, service and grooming inside a mock aircraft cabin.',
    tag: 'Cabin Crew Training',
  },
  {
    pct: '86%',
    desc: 'Pilot students prepare for DGCA exams with ground school classes and flight simulator sessions.',
    tag: 'CPL Ground School',
  },
  {
    pct: '78%',
    desc: 'Students attend mock interviews and placement drives with airline recruiters before they graduate.',
    tag: 'Airline Placements',
  },
];

const FASHION_STATS = [
  {
    pct: '94%',
    desc: 'Fashion students design, drape and stitch collections in our in-house design studio.',
    tag: 'Design Studio',
  },
  {
    pct: '89%',
    desc: 'Students learn styling, grooming and ramp walk from working fashion professionals.',
    tag: 'Styling & Grooming',
  },
  {
    pct: '82%',
    desc: 'Every student builds a portfolio and walks the runway at our annual fashion show.',
    tag: 'Portfolio & Runway',
  },
];

const FASHION_LOOKS = Array.from({ length: 15 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `/fashion/look-${num}.jpg`;
});

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [showHeadline, setShowHeadline] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isWideNav, setIsWideNav] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [careerVisible, setCareerVisible] = useState(false);
  const [activeGate, setActiveGate] = useState(0);
  const [activeStat, setActiveStat] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [cardPhase, setCardPhase] = useState<'aviation' | 'fashion'>('aviation');
  const [fashionSlots, setFashionSlots] = useState([0, 5, 10]);
  const [fashionTurn, setFashionTurn] = useState(0);
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerMsg, setFooterMsg] = useState('');

  useEffect(() => {
    const id = window.setInterval(() => {
      setFashionTurn((prevTurn) => {
        const slot = prevTurn % 3;
        setFashionSlots((prevSlots) => {
          const next = [...prevSlots];
          next[slot] = (next[slot] + 1) % FASHION_LOOKS.length;
          return next;
        });
        return prevTurn + 1;
      });
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  const [formState, setFormState] = useState({
    name: '',
    mobile: '',
    email: '',
    school: 'School of Aviation',
    course: 'Cabin Crew Training',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [dialRotation, setDialRotation] = useState(0);
  const [hScrollProgress, setHScrollProgress] = useState(0);
  const programmesRef = useRef<HTMLElement | null>(null);
  const careerRef = useRef<HTMLElement | null>(null);
  const readinessRef = useRef<HTMLElement | null>(null);
  const hScrollRef = useRef<HTMLElement | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const maxScroll = Math.max(window.innerHeight * 0.75, 360);
      const progress = Math.min(Math.max(currentY / maxScroll, 0), 1);
      const pastBanner = currentY > window.innerHeight * 1.15;
      const scrollingUp = currentY < lastScrollY.current;

      setScrollProgress(progress);
      setIsWideNav(pastBanner);

      if (!pastBanner) {
        setShowNav(progress > 0.65);
      } else {
        setShowNav(scrollingUp);
      }

      if (programmesRef.current) {
        const rect = programmesRef.current.getBoundingClientRect();
        const scrollable = programmesRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const sectionProgress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          const idx = Math.min(Math.floor(sectionProgress * GATES.length), GATES.length - 1);
          setActiveGate(idx);
        }
      }

      if (readinessRef.current) {
        const rect = readinessRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const scrollable = readinessRef.current.offsetHeight - vh;
        // Small screens use normal flow (no sticky pin), so drive the steps
        // from the section passing through the viewport instead.
        const stacked = window.matchMedia('(max-width: 960px)').matches;
        const p = stacked
          ? Math.min(Math.max((vh - rect.top) / (rect.height + vh), 0), 1)
          : scrollable > 0
            ? Math.min(Math.max(-rect.top / scrollable, 0), 1)
            : 0;
        setDialRotation(p * 720);
        setActiveStat(Math.min(2, Math.floor(p * 3)));
        // Right stats: first half shows aviation stats, second half swaps to
        // the fashion stats. Each set focuses one stat at a time.
        const fashionPhase = p >= 0.5;
        const cardP = Math.min(Math.max(fashionPhase ? (p - 0.5) * 2 : p * 2, 0), 1);
        setCardPhase(fashionPhase ? 'fashion' : 'aviation');
        setActiveCard(Math.min(AVIATION_STATS.length - 1, Math.floor(cardP * AVIATION_STATS.length)));
      }

      if (hScrollRef.current) {
        const rect = hScrollRef.current.getBoundingClientRect();
        const scrollable = hScrollRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          setHScrollProgress(p);
        }
      }

      // Two paths stage: swap Aviation (text left, image right) to
      // Fashion (image left, text right) as the pinned section scrolls.
      const pathEl = careerRef.current;
      if (pathEl) {
        const stacked = window.matchMedia('(max-width: 860px)').matches;
        if (stacked) {
          pathEl.classList.remove('is-fashion');
          pathEl.style.removeProperty('--p');
        } else {
          const rect = pathEl.getBoundingClientRect();
          const scrollable = pathEl.offsetHeight - window.innerHeight;
          if (scrollable > 0) {
            const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
            const t = Math.min(Math.max((raw - 0.1) / 0.8, 0), 1);
            const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            pathEl.style.setProperty('--p', eased.toFixed(4));
            pathEl.classList.toggle('is-fashion', eased > 0.5);
          }
        }
      }



      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const el = programmesRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = careerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCareerVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleVideoTimeUpdate = (e: SyntheticEvent<HTMLVideoElement>) => {
    const currentTime = e.currentTarget.currentTime;
    const shouldShow = currentTime >= 3;
    if (shouldShow !== showHeadline) {
      setShowHeadline(shouldShow);
    }
  };

  const handleCourseEnquiry = (courseTitle: string, school: string) => {
    setFormState((prev) => ({ ...prev, course: courseTitle, school }));
    setFormSubmitted(false);
    document.getElementById('admissions-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.mobile.trim() || !formState.email.trim()) {
      setFormError('Please fill in your name, mobile number, and email address.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const navigateTo = (path: string) => {
    if (path.startsWith('#')) {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById(path.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        document.getElementById(path.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeRoute = SITE_ROUTES.find((r) => r.path === currentPath);

  useEffect(() => {
    document.title = activeRoute
      ? `${activeRoute.title} | MR International School of Aviation`
      : 'MR International School of Aviation | Fashion in Chennai';
  }, [activeRoute]);

  const isExpanded = scrollProgress > 0.65;

  return (
    <SmoothScrollProvider>
    <div className="page-wrapper">
      {/* Floating Navbar (always visible on subpages, scroll-revealed on home) */}
      <header className={`navbar ${showNav || activeRoute ? 'navbar-visible' : ''} ${isWideNav || activeRoute ? 'navbar-wide' : ''}`}>
        <div className="navbar-inner">
          <a href="#top" className="nav-logo" aria-label="MR International School of Aviation">
            <img src="/logo.webp" alt="MR International School of Aviation" />
          </a>

          <nav className="nav-pill" aria-label="Primary navigation">
            <div className="nav-links">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="nav-right">
            <a href="#admissions-enquiry" className="nav-cta-btn">
              <span>Apply Now</span>
              <span className="nav-cta-circle" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      {activeRoute ? (
        <SubPageView route={activeRoute} onNavigate={navigateTo} />
      ) : (
        <>
          {/* Scroll-Driven Hero Section */}
          <main id="top" className="scroll-stage">
            <div className="sticky-viewport">
              {/* Initial Top Editorial Content (fades out on scroll) */}
              <div
                className="intro-header"
                style={{
                  opacity: Math.max(1 - scrollProgress * 2.2, 0),
                  transform: `translateY(${-scrollProgress * 48}px)`,
                  pointerEvents: scrollProgress > 0.35 ? 'none' : 'auto',
                }}
              >
                <img
                  src="/logo.webp"
                  alt="MR International School of Aviation"
                  className="intro-logo"
                />
                <h1 className="intro-title">
                  Your Future
                  <br />
                  <span className="intro-title-accent">Takes Flight Here</span>
                </h1>
              </div>

              {/* Video Card that zooms to Fullscreen on scroll */}
              <div
                className="video-card-shell"
                style={{
                  ['--p' as string]: scrollProgress,
                }}
              >
                <video
                  className="video-player"
                  src="/banner.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  onTimeUpdate={handleVideoTimeUpdate}
                />

                {/* Darker atmospheric layers (strengthen on scroll) */}
                <div
                  className="banner-gradient-layer"
                  style={{ opacity: 0.35 + scrollProgress * 0.65 }}
                  aria-hidden="true"
                />
                <div
                  className="banner-vignette-layer"
                  style={{ opacity: 0.25 + scrollProgress * 0.75 }}
                  aria-hidden="true"
                />

                {/* Card Corner Details (visible before zoom) */}
                {/* Bottom Card Nav Bar (fades out on scroll) */}
                <nav
                  className="card-bottom-nav"
                  aria-label="Card navigation"
                  style={{
                    opacity: Math.max(1 - scrollProgress * 2.8, 0),
                    transform: `translate(-50%, ${scrollProgress * 24}px)`,
                    pointerEvents: scrollProgress > 0.3 ? 'none' : 'auto',
                  }}
                >
                  {NAV_ITEMS.map((item) => (
                    <a key={item.label} href={item.href} className="card-bottom-link">
                      {item.label}
                    </a>
                  ))}
                </nav>

                {/* Fullscreen Takeoff Headline (visible after takeoff & zoom) */}
                <div
                  className={`hero-headline-wrap ${showHeadline && isExpanded ? 'visible' : ''}`}
                >
                  <h2 className="hero-headline">
                    <span className="hero-headline-top">We are the</span>
                    <span className="hero-headline-bottom">Leaders</span>
                  </h2>
                </div>
              </div>
            </div>
          </main>

          {/* Digital Agency Banner (pinned scroll section) */}
          <AgencySection />

          {/* About Section (Who We Are + Photo Strip + By The Numbers) */}
          <section id="about" className="who-section">
            <div className="who-container">
              <div className="who-top">
                <div className="who-left">
                  <span className="who-kicker">
                    <span className="who-kicker-dot" aria-hidden="true" />
                    WHO WE ARE
                  </span>
                  <ScrollReveal delay={0.05}>
                    <h2 className="who-title">
                      Career-first aviation &amp; fashion programmes for{' '}
                      <span className="title-red">future leaders.</span>
                    </h2>
                  </ScrollReveal>
                </div>
              </div>

              <div className="who-numbers-wrap">
                <span className="who-kicker">
                  <span className="who-kicker-dot" aria-hidden="true" />
                  BY THE NUMBERS
                </span>
                <Stagger className="who-numbers-grid" stagger={0.09}>
                  {[
                    { num: '98%', label: 'Placement Guidance' },
                    { num: '4', label: 'Specialised Programmes' },
                    { num: '100%', label: 'Practical Training' },
                    { num: '1', label: 'Chennai Campus' },
                  ].map((stat) => (
                    <StaggerItem key={stat.label} className="who-stat">
                      <strong>{stat.num}</strong>
                      <div className="who-stat-divider" aria-hidden="true" />
                      <h3>{stat.label}</h3>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </section>

          {/* International School of Fashion — 3-Column Editorial Triptych */}
          <section
            id="fashion-couture"
            className="fashion-triptych-section"
            aria-label="School of Fashion lookbook"
          >
            <div className="fashion-triptych-grid">
              {fashionSlots.map((imgIdx, idx) => (
                <div key={idx} className="fashion-triptych-panel">
                  <Parallax className="fx-media" distance={18 + idx * 6}>
                    <img
                      key={`trip-${idx}-${imgIdx}`}
                      src={FASHION_LOOKS[imgIdx]}
                      alt={`School of Fashion editorial look ${imgIdx + 1}`}
                      className={`fashion-mag-fade ${fashionTurn % 3 === idx ? 'fashion-triptych-active' : ''}`}
                    />
                  </Parallax>
                </div>
              ))}
            </div>
            <div className="fashion-triptych-overlay">
              <div className="fashion-triptych-overlay-inner">
                <div>
                  <ScrollReveal delay={0.05}>
                    <span className="fashion-triptych-kicker">MR INTERNATIONAL</span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.1}>
                    <h2 className="fashion-triptych-title">School of Fashion</h2>
                  </ScrollReveal>
                </div>
                <ScrollReveal className="fx-inline" delay={0.2}>
                  <button
                    type="button"
                    className="fashion-triptych-btn"
                    onClick={() => navigateTo('/school-of-fashion')}
                  >
                    Explore Programme <span aria-hidden="true">→</span>
                  </button>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* Programmes & Campus Section */}
          <section
            id="programmes"
            ref={programmesRef}
            className={`gates-section ${sectionVisible ? 'in-view' : ''}`}
          >
            <div className="gates-sticky">
              <div className="gates-container">
                <div className="gates-header">
                  <div className="gates-header-left">
                    <ScrollReveal>
                      <span className="gates-kicker">ABOUT US</span>
                    </ScrollReveal>
                    <ScrollReveal delay={0.08}>
                      <h2 className="gates-title">From Your First Class to <span className="title-red">Your First Flight.</span></h2>
                    </ScrollReveal>
                  </div>
                  <p className="gates-subtitle">
                    <strong>Train. Fly. Excel.</strong> One academy, all the way to the cabin.
                  </p>
                </div>

                <div className="gates-grid">
                  {GATES.map((item, idx) => (
                    <article
                      key={item.num}
                      className={`gate-card ${item.variant} ${activeGate === idx ? 'is-active' : 'is-shrunk'}`}
                      onClick={() => setActiveGate(idx)}
                    >
                      <div className="gate-card-top">
                        <span className="gate-icon-badge" aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                          </svg>
                        </span>
                        <span className="gate-kicker-label">{item.kicker}</span>
                      </div>

                      <div className="gate-num">{item.num}</div>
                      <h3 className="gate-card-title">{item.title}</h3>
                      <p className="gate-card-desc">{item.desc}</p>

                      <div className="gate-card-footer">
                        <span className="gate-pill">{item.gate}</span>
                      </div>
                      <img src={item.img} alt={item.title} className="gate-card-img" />
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Two Paths Section: Aviation and Fashion */}
          <section
            id="training"
            ref={careerRef}
            className={`path-section ${careerVisible ? 'in-view' : ''}`}
          >
            <div className="path-sticky">
              <div className="path-stage">
                <span className="path-card-panel" aria-hidden="true" />

                <div className="path-pane path-pane-aviation">
                  <span className="path-pane-label">
                    <span className="path-tag-dot" aria-hidden="true" />
                    School of Aviation
                  </span>
                  <span className="path-rule" aria-hidden="true" />
                  <h3 className="path-pane-title">Your Dream Career Takes Flight.</h3>
                  <ul className="path-pane-list">
                    <li>Cabin Crew Training</li>
                    <li>Commercial Pilot (CPL / DGCA)</li>
                    <li>Professional Grooming</li>
                    <li>Interview Preparation</li>
                  </ul>
                  <span className="path-rule" aria-hidden="true" />
                  <div className="path-stats">
                    <div className="path-stat">
                      <strong>DGCA</strong>
                      <span>CPL ground exam preparation</span>
                    </div>
                    <div className="path-stat">
                      <strong>1 Yr</strong>
                      <span>Cabin crew training programme</span>
                    </div>
                  </div>
                  <span className="path-rule path-rule-last" aria-hidden="true" />
                  <button
                    type="button"
                    className="path-pane-cta"
                    onClick={() => navigateTo('/school-of-aviation')}
                  >
                    Explore Aviation <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="path-pane path-pane-fashion">
                  <span className="path-pane-label">
                    <span className="path-tag-dot" aria-hidden="true" />
                    School of Fashion
                  </span>
                  <span className="path-rule" aria-hidden="true" />
                  <h3 className="path-pane-title">Your Style Becomes Your Career.</h3>
                  <ul className="path-pane-list">
                    <li>Fashion Design</li>
                    <li>Styling and Grooming</li>
                    <li>Runway and Pageant Training</li>
                    <li>Portfolio and Brand Building</li>
                  </ul>
                  <span className="path-rule" aria-hidden="true" />
                  <div className="path-stats">
                    <div className="path-stat">
                      <strong>10+2</strong>
                      <span>Eligibility, any stream</span>
                    </div>
                    <div className="path-stat">
                      <strong>Studio</strong>
                      <span>Hands-on design and styling</span>
                    </div>
                  </div>
                  <span className="path-rule path-rule-last" aria-hidden="true" />
                  <button
                    type="button"
                    className="path-pane-cta"
                    onClick={() => navigateTo('/school-of-fashion')}
                  >
                    Explore Fashion <span aria-hidden="true">→</span>
                  </button>
                </div>

                <figure className="path-shot path-shot-aviation">
                  <span className="path-shot-bg" aria-hidden="true" />
                  <img className="path-shot-ambient" src="/lady.png" alt="" aria-hidden="true" />
                  <img
                    className="path-shot-main"
                    src="/lady.png"
                    alt="Cabin crew student in a red uniform holding a toy aircraft"
                  />
                </figure>

                <figure className="path-shot path-shot-fashion">
                  <span className="path-shot-bg" aria-hidden="true" />
                  <img
                    className="path-shot-ambient"
                    src="/fashion-model-red.png"
                    alt=""
                    aria-hidden="true"
                  />
                  <img
                    className="path-shot-main"
                    src="/fashion-model-red.png"
                    alt="Fashion student in a red gown with a crown"
                  />
                </figure>
              </div>
            </div>
          </section>

{/* Infographic Problem Section */}
          <section id="gallery" ref={readinessRef} className="readiness-section">
            <div className="readiness-sticky">
              <div className="readiness-container">
                <div className="readiness-top">
                  <div className="readiness-heading">
                    <span className="readiness-num">03</span>
                    <ScrollReveal delay={0.08}>
                      <h2 className="readiness-title">Problem</h2>
                    </ScrollReveal>
                  </div>
                  <div className="readiness-ring" aria-hidden="true" />
                </div>

                <div className="readiness-grid">
                  {/* Left Stats */}
                  <div className="readiness-stats">
                    {SCHOOL_STATS.map((stat, idx) => (
                      <div
                        key={stat.pct}
                        className={`readiness-stat ${activeStat === idx ? 'is-focused' : 'is-blurred'}`}
                        onClick={() => setActiveStat(idx)}
                      >
                        <div className="readiness-stat-row">
                          <strong>{stat.pct}</strong>
                          <span className="readiness-connector" aria-hidden="true" />
                        </div>
                        <p>{stat.desc}</p>
                        <span className="readiness-tag">{stat.tag}</span>
                      </div>
                    ))}
                  </div>

                  {/* Center Rotating Aeroplane Fan */}
                  <div className="readiness-center" aria-hidden="true">
                    <div className="readiness-dial-wrap">
                      <div className="readiness-dashed-arc" />
                      <img
                        src="/fan.png"
                        alt=""
                        className="readiness-fan-img"
                        style={{ transform: `rotate(${dialRotation}deg)` }}
                      />
                      <div className="readiness-dial-glow" />
                    </div>
                  </div>

                  {/* Right Stats: same design as the left stats. Aviation set swaps to the fashion set on scroll */}
                  <div className="readiness-cards">
                    <div
                      className={`readiness-card-set ${cardPhase === 'fashion' ? 'is-hidden' : ''}`}
                      aria-hidden={cardPhase === 'fashion'}
                    >
                      {AVIATION_STATS.map((stat, idx) => (
                        <div
                          key={stat.pct}
                          className={`readiness-stat ${cardPhase === 'aviation' && activeCard === idx ? 'is-focused' : 'is-blurred'}`}
                        >
                          <div className="readiness-stat-row">
                            <strong>{stat.pct}</strong>
                            <span className="readiness-connector" aria-hidden="true" />
                          </div>
                          <p>{stat.desc}</p>
                          <span className="readiness-tag">{stat.tag}</span>
                        </div>
                      ))}
                    </div>
                    <div
                      className={`readiness-card-set ${cardPhase === 'aviation' ? 'is-hidden' : ''}`}
                      aria-hidden={cardPhase === 'aviation'}
                    >
                      {FASHION_STATS.map((stat, idx) => (
                        <div
                          key={stat.pct}
                          className={`readiness-stat ${cardPhase === 'fashion' && activeCard === idx ? 'is-focused' : 'is-blurred'}`}
                        >
                          <div className="readiness-stat-row">
                            <strong>{stat.pct}</strong>
                            <span className="readiness-connector" aria-hidden="true" />
                          </div>
                          <p>{stat.desc}</p>
                          <span className="readiness-tag">{stat.tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Horizontal Scroll-Driven Showcase Section */}
          <section id="courses" ref={hScrollRef} className="hscroll-section">
            <div className="hscroll-sticky">
              <div
                className="hscroll-track"
                style={{
                  transform: `translateX(-${hScrollProgress * (window.innerWidth <= 900 ? 75 : 60)}%)`,
                }}
              >
                <div className="hscroll-panel hscroll-dark hscroll-intro">

                  <ScrollReveal>
                    <h2 className="hscroll-intro-title">
                      Aviation thinking.
                      <br />
                      Design sensibility.
                      <br />
                      <span className="title-red">Career delivery.</span>
                    </h2>
                  </ScrollReveal>
                </div>

                <div className="hscroll-panel hscroll-light">
                  <ScrollReveal>
                    <h3 className="hscroll-panel-title">Cabin Crew</h3>
                  </ScrollReveal>
                  <img src="/course-2.jpg" alt="Cabin Crew Training" className="hscroll-img" />
                  <div className="hscroll-footer-row">
                    <p className="hscroll-caption">
                      In-flight safety, grooming, and airline hospitality aligned with global standards.
                    </p>
                    <button
                      type="button"
                      className="hscroll-cta"
                      onClick={() => navigateTo('/cabin-crew-training')}
                    >
                      Explore Programme →
                    </button>
                  </div>
                </div>

                <div className="hscroll-panel hscroll-dark">
                  <ScrollReveal>
                    <h3 className="hscroll-panel-title">Ground Academy</h3>
                  </ScrollReveal>
                  <img src="/course-1.jpg" alt="Ground Academy CPL" className="hscroll-img" />
                  <div className="hscroll-footer-row">
                    <p className="hscroll-caption">
                      Structured DGCA theory preparation in navigation, meteorology, and regulations.
                    </p>
                    <button
                      type="button"
                      className="hscroll-cta"
                      onClick={() => navigateTo('/ground-academy-cpl')}
                    >
                      Explore Programme →
                    </button>
                  </div>
                </div>

                <div className="hscroll-panel hscroll-light">
                  <ScrollReveal>
                    <h3 className="hscroll-panel-title">Fashion &amp; Styling</h3>
                  </ScrollReveal>
                  <img src="/fashion-school.jpg" alt="Fashion and Styling" className="hscroll-img" />
                  <div className="hscroll-footer-row">
                    <p className="hscroll-caption">
                      University-approved vocational studio training, draping, and portfolio mastery.
                    </p>
                    <button
                      type="button"
                      className="hscroll-cta"
                      onClick={() => navigateTo('/fashion-and-styling')}
                    >
                      Explore Programme →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Crimson Split Lady Banner Section */}
          <section className="split-banner-section">
            <div className="split-banner-crimson" aria-hidden="true" />
            <div className="split-banner-container">
              <div className="split-banner-grid">
                {/* Left Bold + Outlined Typography */}
                <div className="split-banner-left">
                  <ScrollReveal>
                    <h2 className="split-banner-headline">
                      <span className="sb-solid">98%</span>
                      <span className="sb-solid-sub">PLACEMENT</span>
                      <span className="sb-outline">GUIDED</span>
                      <span className="sb-outline">CAREER.</span>
                    </h2>
                  </ScrollReveal>
                </div>

                {/* Center Lady Image */}
                <div className="split-banner-center">
                  <img
                    src="/lady.png"
                    alt="MR International School of Aviation Cabin Crew"
                    className="split-banner-lady"
                  />
                </div>

                {/* Right Info & Icon Boxes */}
                <div className="split-banner-right">
                  <ScrollReveal delay={0.05}>
                    <h3 className="split-banner-title">
                      Join MR
                      <br />
                      International
                      <br />
                      Chennai.
                    </h3>
                  </ScrollReveal>

                  <Stagger className="split-banner-boxes" stagger={0.1}>
                    <StaggerItem className="sb-box">
                      <span className="sb-box-icon" aria-hidden="true">✈</span>
                      <span className="sb-box-text">INDUSTRY-FOCUSED TRAINING</span>
                    </StaggerItem>
                    <StaggerItem className="sb-box">
                      <span className="sb-box-icon" aria-hidden="true">✦</span>
                      <span className="sb-box-text">100% INTERVIEW GUIDANCE</span>
                    </StaggerItem>
                  </Stagger>

                  <ScrollReveal className="split-banner-brand" delay={0.18}>
                    <img src="/logo.webp" alt="MR Logo" />
                    <div className="sb-brand-stat">
                      <strong>#1</strong>
                      <span>Chennai</span>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>

          {/* Schools, Vision & Mission Section */}
          <section id="schools" className="schools-section">
            <div className="schools-container">
              <div className="schools-header">
                <ScrollReveal>
                  <span className="schools-kicker">EXPLORE OUR SCHOOLS</span>
                </ScrollReveal>
                <ScrollReveal delay={0.08}>
                  <h2 className="schools-title">Two Specialized Schools. <span className="title-red">One Standard of Excellence.</span></h2>
                </ScrollReveal>
              </div>

              <div className="schools-grid">
                <div className="school-card school-aviation">
                  <span className="school-badge">School of Aviation</span>
                  <h3>Cabin Crew, MBA &amp; DGCA Ground Academy</h3>

                  <button
                    type="button"
                    className="school-btn"
                    onClick={() => handleCourseEnquiry('Cabin Crew Training', 'School of Aviation')}
                  >
                    Apply to Aviation →
                  </button>
                </div>

                <div className="school-card school-fashion">
                  <span className="school-badge">School of Fashion</span>
                  <h3>Fashion &amp; Styling (University-Approved)</h3>

                  <button
                    type="button"
                    className="school-btn"
                    onClick={() =>
                      handleCourseEnquiry(
                        'Fashion & Styling (University-Approved Vocational Programme)',
                        'School of Fashion'
                      )
                    }
                  >
                    Apply to Fashion →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Editorial Our Vision & Our Mission Section */}
          <section className="vm-section">
            <div className="vm-dots" aria-hidden="true" />
            <div className="vm-stairs" aria-hidden="true" />
            <div className="vm-container">
              <Parallax className="vm-block vm-vision" distance={18}>
                <div className="vm-frame">
                  <h3>Our Vision</h3>
                </div>
                <p>
                  To be Chennai’s premier academy shaping confident, globally ready professionals in
                  aviation and fashion through discipline, mentorship, and practical mastery.
                </p>
              </Parallax>

              <Parallax className="vm-block vm-mission" distance={28}>
                <div className="vm-frame">
                  <h3>Our Mission</h3>
                </div>
                <p>
                  Deliver industry-aligned curricula, modern training facilities, and 100% interview
                  preparation from classroom to career placement.
                </p>
              </Parallax>
            </div>
          </section>

          {/* Student Testimonials (auto-sliding quote cards) */}
          <TestimonialsSection />

          {/* Training Facilities & Student Life — Modern Portrait Cards */}
          <section className="facilities-section facilities-cats-section">
            <div className="facilities-cats-container">
              <div className="facilities-cats-header">
                <ScrollReveal>
                  <h2>
                    Built for Practical Mastery &amp; <span>Industry Exposure.</span>
                  </h2>
                </ScrollReveal>
                <ScrollReveal className="fx-inline" delay={0.1}>
                  <button
                    type="button"
                    className="facilities-cats-pill"
                    onClick={() => navigateTo('/student-life')}
                  >
                    Explore campus
                  </button>
                </ScrollReveal>
              </div>

              <div className="facilities-cats-grid">
                {FACILITIES_DATA.slice(0, 3).map((f, idx) => {
                  const imgs = [
                    { src: '/grooming-studio.jpg', pos: 'center top', bg: '#141416' },
                    { src: '/course-1.jpg', pos: 'center center', bg: '#141416' },
                    { src: '/fashion/look-08.jpg', pos: 'center top', bg: '#141416' },
                  ];
                  return (
                    <Parallax key={f.num} className="fx-cell" distance={[26, 12, 20][idx]}>
                      <article
                        className="facilities-cat-card"
                        style={{ backgroundColor: imgs[idx].bg }}
                        onClick={() => navigateTo('/student-life')}
                      >
                        <img
                          src={imgs[idx].src}
                          alt={f.title}
                          className="facilities-cat-img"
                          style={{ objectPosition: imgs[idx].pos }}
                        />
                        <div className="facilities-cat-scrim" aria-hidden="true" />
                        <span className="facilities-cat-arrow" aria-hidden="true">
                          ↗
                        </span>
                        <div className="facilities-cat-body">
                          <h3>{f.title}</h3>
                        </div>
                      </article>
                    </Parallax>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Admissions & Enquiry Form Section */}
          <section id="admissions-enquiry" className="split-enquiry-section">
            <div className="split-enquiry-container">
              <div className="split-enquiry-shell">
                {/* Left Brand Panel */}
                <div className="split-enquiry-left">
                  <div className="se-left-bottom">
                    <span className="se-pill">Admissions Open 2026</span>
                    <h2 className="se-giant-title">Start your Journey</h2>
                    <p className="se-left-sub">
                      Follow these simple steps to join MR International.
                    </p>

                    <div className="se-steps">
                      <div className="se-step active">
                        <span className="se-step-num">1</span>
                        <span className="se-step-text">Choose your programme</span>
                      </div>
                      <div className="se-step">
                        <span className="se-step-num">2</span>
                        <span className="se-step-text">Talk to our admissions team</span>
                      </div>
                      <div className="se-step">
                        <span className="se-step-num">3</span>
                        <span className="se-step-text">Confirm your seat on campus</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right White Form Panel */}
                <div className="split-enquiry-right">
                  <h3 className="se-right-title">Join Us</h3>

                  {formSubmitted ? (
                    <div className="enquiry-thankyou">
                      <span className="thankyou-badge">✓</span>
                      <h4>Thank You, {formState.name}!</h4>
                      <p>
                        Your enquiry for <strong>{formState.course}</strong> has been received. Our
                        Chennai team will contact you at <strong>{formState.mobile}</strong>.
                      </p>
                      <button
                        type="button"
                        className="se-submit-btn"
                        onClick={() => setFormSubmitted(false)}
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form className="se-form" onSubmit={handleEnquirySubmit} noValidate>
                      <div className="se-form-row">
                        <div className="se-field">
                          <label className="se-label" htmlFor="se-name">
                            Full Name
                          </label>
                          <input
                            id="se-name"
                            type="text"
                            placeholder="Your full name"
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className="se-field">
                          <label className="se-label" htmlFor="se-email">
                            Email address
                          </label>
                          <input
                            id="se-email"
                            type="email"
                            placeholder="you@email.com"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="se-field">
                        <label className="se-label" htmlFor="se-phone">
                          Phone number
                        </label>
                        <input
                          id="se-phone"
                          type="tel"
                          placeholder="+91 00000 00000"
                          value={formState.mobile}
                          onChange={(e) => setFormState({ ...formState, mobile: e.target.value })}
                          required
                        />
                      </div>

                      <div className="se-field">
                        <label className="se-label" id="se-course-label">
                          Programme
                        </label>
                        <div className="se-custom-dropdown">
                          <button
                            type="button"
                            className={`se-dropdown-trigger ${courseDropdownOpen ? 'open' : ''}`}
                            aria-expanded={courseDropdownOpen}
                            aria-labelledby="se-course-label"
                            onClick={() => setCourseDropdownOpen((prev) => !prev)}
                          >
                            <span className="se-dropdown-value">{formState.course}</span>
                            <span className="se-dropdown-arrow" aria-hidden="true">▾</span>
                          </button>

                          {courseDropdownOpen && (
                            <div className="se-dropdown-menu" role="listbox" aria-label="Choose your course">
                              {COURSES_DATA.map((c) => (
                                <button
                                  key={c.num}
                                  type="button"
                                  role="option"
                                  aria-selected={formState.course === c.title}
                                  className={`se-dropdown-item ${formState.course === c.title ? 'active' : ''}`}
                                  onClick={() => {
                                    setFormState({
                                      ...formState,
                                      course: c.title,
                                      school: c.school,
                                    });
                                    setCourseDropdownOpen(false);
                                  }}
                                >
                                  <span>{c.title}</span>
                                  <small>{c.school}</small>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="se-field">
                        <label className="se-label" htmlFor="se-message">
                          Message
                        </label>
                        <textarea
                          id="se-message"
                          rows={3}
                          className="se-textarea"
                          placeholder="Tell us what you want to know"
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        />
                      </div>

                      {formError && <p className="enquiry-error">{formError}</p>}
                      <button type="submit" className="se-submit-btn">
                        Continue
                      </button>

                      <div className="se-divider">Or</div>

                      <a
                        href="https://wa.me/919176338223"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="se-alt-btn"
                      >
                        Chat with us on WhatsApp
                      </a>

                      <p className="se-form-note">
                        By submitting this form, you agree that our admissions team may contact you
                        about your enquiry. <a href="#contact">Contact us</a>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Frequently Asked Questions */}
          <FaqSection />
        </>
      )}
      <footer id="contact" className="avi-footer">
        <div className="avi-footer-card">
          <div className="avi-footer-brand-col">
            <a href="#top" className="avi-footer-brand" aria-label="MR International School of Aviation">
              <img src="/logo.webp" alt="MR International School of Aviation" />
            </a>
            {/* <p className="avi-footer-tagline">Aviation and fashion training in Chennai.</p> */}
          </div>

          <nav className="avi-footer-col avi-footer-col-explore" aria-label="Explore">
            <span className="avi-footer-col-title">Explore</span>
            <a href="#about">About</a>
            <a href="#programmes">Programmes</a>
            <a href="#training">Training</a>
            <a href="#gallery">Gallery</a>
          </nav>

          <nav className="avi-footer-col avi-footer-col-schools" aria-label="Schools">
            <span className="avi-footer-col-title">Schools</span>
            <a href="#programmes">Aviation</a>
            <a href="#fashion-couture">Fashion</a>
            <a href="#admissions-enquiry">Admissions</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="avi-footer-col avi-footer-col-contact">
            <span className="avi-footer-col-title">Contact</span>
            <a href="tel:+919176338223">+91 91763 38223</a>
            <a href="mailto:admissions@mraset.in">admissions@mraset.in</a>
            <span className="avi-footer-addr">Megh Towers, 1st Floor, Maduravoyal, Chennai, India</span>
          </div>

          <a href="#top" className="avi-footer-top-btn">
            Back to top
            <span className="avi-footer-top-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </span>
          </a>

          <div className="avi-footer-news">
            <p className="avi-footer-news-title">
              MR International
              <br />
              in your inbox.
            </p>
            <form
              className="avi-footer-news-form"
              onSubmit={(event) => {
                event.preventDefault();
                const email = footerEmail.trim();
                if (!email) return;
                setFooterMsg(`Thanks. Updates will go to ${email}.`);
                setFooterEmail('');
              }}
            >
              <input
                type="email"
                required
                placeholder="name@example.com"
                aria-label="Email address"
                value={footerEmail}
                onChange={(event) => setFooterEmail(event.target.value)}
              />
              <button type="submit" aria-label="Subscribe for updates">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </form>
            {footerMsg && <p className="avi-footer-news-msg">{footerMsg}</p>}
          </div>

          <div className="avi-footer-meta">
            <a className="avi-footer-mail" href="mailto:admissions@mraset.in">admissions@mraset.in</a>
            <span className="avi-footer-copy">
              © 2026 MR International School of Aviation &amp; Fashion
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919176338223"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
        </svg>
      </a>
    </div>
    </SmoothScrollProvider>
  );
}

export default App;

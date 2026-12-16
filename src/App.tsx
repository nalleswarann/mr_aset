import { useEffect, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { COURSES_DATA, FACILITIES_DATA, TESTIMONIALS_DATA } from './data/courses';
import { SITE_ROUTES, SubPageView } from './components/SubPageView';
import './App.css';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Uniform', href: '#uniform' },
  { label: 'Training', href: '#training' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const GATES = [
  {
    num: '01',
    kicker: 'PROGRAMMES',
    title: 'Cabin Crew Training',
    desc: 'Turn your passion for aviation into a rewarding career. Get industry-focused training to become a confident, professional airline cabin crew member.',
    gate: 'Gate 01 · CABIN',
    variant: 'card-accent',
    img: '/course-2.jpg',
  },
  {
    num: '02',
    kicker: 'PROGRAMMES',
    title: 'Commercial Pilot Licence (CPL)',
    desc: 'Build your future in the skies with professional ground training and preparation for DGCA theory examinations.',
    gate: 'Gate 02 · DGCA',
    variant: 'card-dark',
    img: '/course-1.jpg',
  },
  {
    num: '03',
    kicker: 'CAMPUS',
    title: 'Chennai',
    desc: 'Begin your aviation journey at our Chennai campus. Megh Towers, Maduravoyal, Chennai.',
    gate: 'Gate 03 · MAA',
    variant: 'card-light',
    img: '/course-3.jpg',
  },
  {
    num: '04',
    kicker: 'ADMISSIONS',
    title: 'Admissions Open',
    desc: 'Your aviation career starts here. Enrol now for our upcoming batch and take the first step towards your dream career.',
    gate: 'Gate 04 · NOW BOARDING',
    variant: 'card-dark',
    img: '/lady.png',
  },
];

const TAGLINES = [
  'Your Aviation Journey Starts Here.',
  'Dream Beyond the Sky.',
  'Learn Today. Fly Tomorrow.',
  'Your Future Has No Altitude.',
  'From Classroom to Cockpit.',
];

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [showHeadline, setShowHeadline] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isWideNav, setIsWideNav] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [careerVisible, setCareerVisible] = useState(false);
  const [careerStep, setCareerStep] = useState(0);
  const [activeGate, setActiveGate] = useState(0);
  const [activeStat, setActiveStat] = useState(0);
  const [activeSchoolIdx, setActiveSchoolIdx] = useState(0);
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false);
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
  const dualSchoolsRef = useRef<HTMLElement | null>(null);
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

      if (careerRef.current) {
        const rect = careerRef.current.getBoundingClientRect();
        const scrollable = careerRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          if (p >= 0.66) setCareerStep(3);
          else if (p >= 0.33) setCareerStep(2);
          else if (rect.top < window.innerHeight * 0.75) setCareerStep(1);
          else setCareerStep(0);
        }
      }

      if (readinessRef.current) {
        const rect = readinessRef.current.getBoundingClientRect();
        const scrollable = readinessRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          setDialRotation(p * 720);
          if (p >= 0.66) setActiveStat(2);
          else if (p >= 0.33) setActiveStat(1);
          else setActiveStat(0);
        }
      }

      if (hScrollRef.current) {
        const rect = hScrollRef.current.getBoundingClientRect();
        const scrollable = hScrollRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          setHScrollProgress(p);
        }
      }

      if (dualSchoolsRef.current) {
        const rect = dualSchoolsRef.current.getBoundingClientRect();
        const scrollable = dualSchoolsRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          setActiveSchoolIdx(p >= 0.5 ? 1 : 0);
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

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const targets = document.querySelectorAll(
      '.who-title, .who-stat p, .who-photo-card, .gates-title, .gates-subtitle, .schools-title, .school-card, .vm-frame h3, .vm-block p, .facility-card, .testimonial-card, .finder-card, .readiness-card, .se-giant-title, .se-right-title, .avi-footer-giant, .avi-footer-lead'
    );
    if (!targets.length) return;

    targets.forEach((el, idx) => {
      el.classList.add('stagger-ready');
      (el as HTMLElement).style.transitionDelay = `${(idx % 4) * 70}ms`;
    });

    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('stagger-in');
          } else {
            entry.target.classList.remove('stagger-in');
          }
        });
      },
      { threshold: 0, rootMargin: '50px 0px 50px 0px' }
    );

    targets.forEach((el) => staggerObserver.observe(el));
    return () => staggerObserver.disconnect();
  }, [currentPath]);

  useEffect(() => {
    let rafId = 0;
    const parallaxNodes = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.who-gallery, .career-circle-bg, .path-wheel, .readiness-dial-wrap, .split-banner-crimson, .vm-stairs, .avi-plane-wrap, .avi-footer-oval'
      )
    );
    parallaxNodes.forEach((node) => node.classList.add('parallax-layer'));

    const updateParallax = () => {
      const vh = window.innerHeight;
      parallaxNodes.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const speed = idx % 2 === 0 ? -0.06 : 0.05;
        el.style.setProperty('--parallax-y', `${(centerOffset * speed).toFixed(2)}px`);
      });
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentPath]);

  const activeRoute = SITE_ROUTES.find((r) => r.path === currentPath);

  useEffect(() => {
    document.title = activeRoute
      ? `${activeRoute.title} | MR International School of Excellence`
      : 'MR International School of Excellence | Aviation & Fashion Academy in Chennai';
  }, [activeRoute]);

  const isExpanded = scrollProgress > 0.65;

  return (
    <div className="page-wrapper">
      {/* Floating Navbar (always visible on subpages, scroll-revealed on home) */}
      <header className={`navbar ${showNav || activeRoute ? 'navbar-visible' : ''} ${isWideNav || activeRoute ? 'navbar-wide' : ''}`}>
        <div className="navbar-inner">
          <a href="#top" className="nav-logo" aria-label="MR International School of Excellence">
            <img src="/logo.svg" alt="MR International School of Excellence" />
          </a>

          <nav className="nav-pill" aria-label="Primary navigation">
            <div className="nav-links">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </div>
            <a href="#contact" className="nav-pill-btn" aria-label="Quick contact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </nav>

          <div className="nav-right">
            <div className="nav-socials">
              <a href="#twitter" className="social-circle" aria-label="Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#facebook" className="social-circle" aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a href="#instagram" className="social-circle" aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>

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
                  src="/logo.svg"
                  alt="MR International School of Excellence"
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
                <div
                  className="card-stat-left"
                  style={{ opacity: Math.max(1 - scrollProgress * 2.5, 0) }}
                >
                  <strong>98%</strong>
                  <span>Excellence Rate</span>
                </div>

                <div
                  className="card-stat-right"
                  style={{ opacity: Math.max(1 - scrollProgress * 2.5, 0) }}
                >
                  <strong>Global Standards</strong>
                  <span>World-class aviation &amp; leadership training</span>
                </div>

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

          {/* About Section (Who We Are + Photo Strip + By The Numbers) */}
          <section id="about" className="who-section">
            <div className="who-container">
              <div className="who-top">
                <div className="who-left">
                  <span className="who-kicker">
                    <span className="who-kicker-dot" aria-hidden="true" />
                    WHO WE ARE
                  </span>
                  <h2 className="who-title">
                    We build career-first aviation &amp; fashion programmes to help{' '}
                    <span className="title-red">future leaders</span> lead their industries.
                  </h2>
                </div>
                <button
                  type="button"
                  className="who-link"
                  onClick={() => navigateTo('/about')}
                >
                  → ABOUT THE ACADEMY
                </button>
              </div>

              <div className="who-gallery">
                {[
                  { src: '/course-2.jpg', alt: 'Cabin Crew Training Uniform' },
                  { src: '/course-1.jpg', alt: 'Ground Academy Students' },
                  { src: '/course-3.jpg', alt: 'Campus Uniform & Leadership' },
                  { src: '/lady.png', alt: 'Aviation Hospitality' },
                ].map((img) => (
                  <div key={img.alt} className="who-photo-card">
                    <img src={img.src} alt={img.alt} />
                  </div>
                ))}
              </div>

              <div className="who-numbers-wrap">
                <span className="who-kicker">
                  <span className="who-kicker-dot" aria-hidden="true" />
                  BY THE NUMBERS
                </span>
                <div className="who-numbers-grid">
                  {[
                    {
                      num: '98%',
                      label: 'Placement Guidance',
                      desc: 'Airline & fashion interview preparation from day one.',
                    },
                    {
                      num: '4',
                      label: 'Specialised Programmes',
                      desc: 'Cabin Crew, MBA, DGCA Ground Academy & Fashion.',
                    },
                    {
                      num: '100%',
                      label: 'Practical Training',
                      desc: 'Mock cabin drills, grooming labs & studio portfolios.',
                    },
                    {
                      num: '1',
                      label: 'Chennai Campus',
                      desc: 'Megh Towers, 1st Floor, Maduravoyal, Chennai.',
                    },
                  ].map((stat) => (
                    <div key={stat.label} className="who-stat">
                      <strong>{stat.num}</strong>
                      <div className="who-stat-divider" aria-hidden="true" />
                      <h3>{stat.label}</h3>
                      <p>{stat.desc}</p>
                    </div>
                  ))}
                </div>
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
                    <span className="gates-kicker">ABOUT US</span>
                    <h2 className="gates-title">From Your First Class to <span className="title-red">Your First Flight.</span></h2>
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

                <div className="taglines-marquee" aria-label="Academy taglines">
                  <div className="taglines-track">
                    {[...TAGLINES, ...TAGLINES].map((line, i) => (
                      <span key={`${line}-${i}`} className="tagline-item">
                        <span className="tagline-dot" aria-hidden="true" />
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Dream Career Showcase Section */}
          <section
            id="training"
            ref={careerRef}
            className={`career-section ${careerVisible ? 'in-view' : ''}`}
          >
            <div className="career-sticky">
              <div className="career-top-glow" aria-hidden="true" />
              <div className="career-container">
                <div className="career-grid">
                  {/* Left Column */}
                  <div className="career-left">
                    <div className="career-trio" aria-label="Train. Fly. Excel.">
                      <span className={`career-trio-word ${careerStep >= 1 ? 'shown' : ''}`}>Train.</span>
                      <span className={`career-trio-word ${careerStep >= 2 ? 'shown' : ''}`}>Fly.</span>
                      <span className={`career-trio-word ${careerStep >= 3 ? 'shown' : ''}`}>Excel.</span>
                    </div>
                    <p className="career-body">
                      MR International School of Excellence prepares aspiring aviation professionals for
                      successful careers in the aviation industry. Based in Chennai, we provide
                      industry-focused training in cabin crew, grooming, safety, communication and
                      customer service.
                    </p>
                    <p className="career-body">
                      From your first training session to your placement interviews, our experienced
                      trainers guide you at every step.
                    </p>
                    <div className="career-boarding-badge">
                      <span className="boarding-pill">FLIGHT · 01</span>
                      <span className="boarding-text">
                        Your Journey <span className="title-red">Begins Here.</span> <strong>Your Future Takes Flight.</strong>
                      </span>
                    </div>
                  </div>

                  {/* Center Column: Lady Image */}
                  <div className="career-center">
                    <div className="career-circle-bg" aria-hidden="true" />
                    <img
                      src="/lady.png"
                      alt="MR International School of Excellence Cabin Crew"
                      className="career-lady-img"
                    />
                  </div>

                  {/* Right Column */}
                  <div className="career-right">
                    <h2 className="career-title">
                      Your Dream Career <span className="career-title-accent">Takes Flight.</span>
                    </h2>

                    <ul className="career-list">
                      <li>
                        <strong>Cabin Crew Training</strong> – Learn professional skills aligned with
                        airline expectations.
                      </li>
                      <li>
                        <strong>Diverse Career Programmes</strong> – Explore Fashion, MBA and Ground
                        Academy programmes.
                      </li>
                      <li>
                        <strong>Professional Grooming</strong> – Develop confidence, communication and
                        presentation skills.
                      </li>
                      <li>
                        <strong>Interview Preparation</strong> – Get guided practice to prepare for
                        aviation career opportunities.
                      </li>
                    </ul>

                    <a href="#contact" className="career-cta">
                      ENROL NOW
                    </a>
                  </div>
                </div>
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
                    <h2 className="readiness-title">Problem</h2>
                  </div>
                  <div className="readiness-ring" aria-hidden="true" />
                </div>

                <div className="readiness-grid">
                  {/* Left Stats */}
                  <div className="readiness-stats">
                    {[
                      {
                        pct: '62%',
                        desc: 'Staff Struggle To Process Orders Quickly Due To Slow Navigation And Multiple Steps During Peak Hours.',
                        tag: 'From User Interviews',
                      },
                      {
                        pct: '48%',
                        desc: 'Unclear Item Selection And Lack Of Structured Customization Lead To Frequent Order Mistakes.',
                        tag: 'From Market Research',
                      },
                      {
                        pct: '57%',
                        desc: 'Staff Waste Time Switching Between Categories And Screens To Complete A Single Order.',
                        tag: 'From Survey',
                      },
                    ].map((stat, idx) => (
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

                  {/* Right Frosted Cards */}
                  <div className="readiness-cards">
                    {[
                      { label: 'Cabin Grooming', icon: '✦' },
                      { label: 'Safety & First Aid', icon: '✚' },
                      { label: 'DGCA Ground School', icon: '✈' },
                      { label: 'Mock Interviews', icon: '◎' },
                    ].map((card) => (
                      <div key={card.label} className="readiness-card">
                        <span className="readiness-card-title">{card.label}</span>
                        <span className="readiness-card-icon" aria-hidden="true">
                          {card.icon === '☰' ? '☰' : card.icon === 'sliders' ? '☷' : card.icon === 'doc' ? '▤' : '◷'}
                        </span>
                      </div>
                    ))}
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
                  <span className="hscroll-kicker">[ MR INTERNATIONAL ]</span>
                  <h2 className="hscroll-intro-title">
                    Aviation thinking.
                    <br />
                    Design sensibility.
                    <br />
                    <span className="title-red">Career delivery.</span>
                  </h2>
                </div>

                <div className="hscroll-panel hscroll-light">
                  <span className="hscroll-num">[ 01 ]</span>
                  <h3 className="hscroll-panel-title">Cabin Crew</h3>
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
                  <span className="hscroll-num">[ 02 ]</span>
                  <h3 className="hscroll-panel-title">Ground Academy</h3>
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
                  <span className="hscroll-num">[ 03 ]</span>
                  <h3 className="hscroll-panel-title">Fashion &amp; Styling</h3>
                  <img src="/course-3.jpg" alt="Fashion and Styling" className="hscroll-img" />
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

          {/* Full-Viewport Notched Schools Showcase (After Horizontal Scroll) */}
          <section ref={dualSchoolsRef} className="news-schools-section">
            <div className="news-schools-sticky">
              <div className="news-schools-grid">
                <div className="news-schools-left" key={activeSchoolIdx}>
                  <div>
                    <h2 className="news-schools-giant">
                      {activeSchoolIdx === 0 ? 'AVIATION' : 'FASHION'}
                    </h2>
                    <h3 className="news-schools-sub">
                      {activeSchoolIdx === 0 ? (
                        <>
                          School of Aviation:{' '}
                          <span className="title-red">Cabin Crew, MBA &amp; DGCA Ground Academy</span>
                        </>
                      ) : (
                        <>
                          School of Fashion:{' '}
                          <span className="title-red">University-Approved Fashion &amp; Styling</span>
                        </>
                      )}
                    </h3>
                  </div>

                  <div className="news-schools-bottom">
                    <p>
                      {activeSchoolIdx === 0
                        ? 'Explore our School of Aviation in Chennai — Cabin Crew Training, Industry-Integrated MBA, and DGCA Ground Academy.'
                        : 'Explore our School of Fashion in Chennai — University-Approved Vocational Programme in Fashion & Styling.'}
                    </p>
                    <button
                      type="button"
                      className="hscroll-cta"
                      onClick={() =>
                        navigateTo(
                          activeSchoolIdx === 0 ? '/school-of-aviation' : '/school-of-fashion'
                        )
                      }
                    >
                      EXPLORE SCHOOL →
                    </button>
                  </div>
                </div>

                <div className="news-schools-right">
                  <div className="news-img-card">
                    <img
                      key={activeSchoolIdx}
                      src={activeSchoolIdx === 0 ? '/course-2.jpg' : '/course-3.jpg'}
                      alt={activeSchoolIdx === 0 ? 'School of Aviation' : 'School of Fashion'}
                      className="news-card-img"
                    />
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
                  <h2 className="split-banner-headline">
                    <span className="sb-solid">98%</span>
                    <span className="sb-solid-sub">PLACEMENT</span>
                    <span className="sb-outline">GUIDED</span>
                    <span className="sb-outline">CAREER.</span>
                  </h2>
                </div>

                {/* Center Lady Image */}
                <div className="split-banner-center">
                  <img
                    src="/lady.png"
                    alt="MR International School of Excellence Cabin Crew"
                    className="split-banner-lady"
                  />
                </div>

                {/* Right Info & Icon Boxes */}
                <div className="split-banner-right">
                  <h3 className="split-banner-title">
                    Join MR
                    <br />
                    International
                    <br />
                    Chennai.
                  </h3>

                  <div className="split-banner-boxes">
                    <div className="sb-box">
                      <span className="sb-box-icon" aria-hidden="true">✈</span>
                      <span className="sb-box-text">INDUSTRY-FOCUSED TRAINING</span>
                    </div>
                    <div className="sb-box">
                      <span className="sb-box-icon" aria-hidden="true">✦</span>
                      <span className="sb-box-text">100% INTERVIEW GUIDANCE</span>
                    </div>
                  </div>

                  <div className="split-banner-brand">
                    <img src="/logo.svg" alt="MR Logo" />
                    <div className="sb-brand-stat">
                      <strong>#1</strong>
                      <span>Chennai</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Schools, Vision & Mission Section */}
          <section id="schools" className="schools-section">
            <div className="schools-container">
              <div className="schools-header">
                <span className="schools-kicker">EXPLORE OUR SCHOOLS</span>
                <h2 className="schools-title">Two Specialized Schools. <span className="title-red">One Standard of Excellence.</span></h2>
              </div>

              <div className="schools-grid">
                <div className="school-card school-aviation">
                  <span className="school-badge">School of Aviation</span>
                  <h3>Cabin Crew, MBA &amp; DGCA Ground Academy</h3>
                  <p>
                    Industry-focused aviation training in Chennai covering Cabin Crew hospitality,
                    2-Year Industry-Integrated MBA, and 6-Month DGCA CPL Ground Preparation.
                  </p>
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
                  <p>
                    A University-Approved Vocational Programme blending creative garment design,
                    personal styling, draping, and professional portfolio development.
                  </p>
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
              <div className="vm-block vm-vision">
                <div className="vm-frame">
                  <h3>Our Vision</h3>
                </div>
                <p>
                  To be Chennai’s premier academy shaping confident, globally ready professionals in
                  aviation and fashion through discipline, mentorship, and practical mastery.
                </p>
              </div>

              <div className="vm-block vm-mission">
                <div className="vm-frame">
                  <h3>Our Mission</h3>
                </div>
                <p>
                  Deliver industry-aligned curricula, modern training facilities, and 100% interview
                  preparation from classroom to career placement.
                </p>
              </div>
            </div>
          </section>

          {/* Training Facilities & Student Testimonials Section */}
          <section className="facilities-section">
            <div className="schools-container">
              <div className="schools-header">
                <span className="schools-kicker">TRAINING FACILITIES &amp; STUDENT LIFE</span>
                <h2 className="schools-title">Built for Practical Mastery &amp; <span className="title-red">Industry Exposure.</span></h2>
              </div>

              <div className="facilities-grid">
                {FACILITIES_DATA.map((f) => (
                  <article key={f.num} className="facility-card">
                    <span className="facility-num">{f.num}</span>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </article>
                ))}
              </div>

              <div className="testimonials-grid">
                {TESTIMONIALS_DATA.map((t) => (
                  <blockquote key={t.name} className="testimonial-card">
                    <p className="testimonial-quote">“{t.quote}”</p>
                    <footer className="testimonial-meta">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          {/* Admissions & Enquiry Form Section */}
          <section id="admissions-enquiry" className="split-enquiry-section">
            <div className="split-enquiry-container">
              <div className="split-enquiry-shell">
                {/* Left Light/Crimson Panel */}
                <div className="split-enquiry-left">
                  <div className="se-left-top">
                    <div className="se-counselor">
                      <div className="se-logo-only">
                        <img src="/logo.svg" alt="MR International School of Excellence" />
                      </div>
                    </div>
                    <div className="se-top-btns">
                      <a href="mailto:admissions@mraset.in" className="se-dark-pill">
                        admissions@mraset.in
                      </a>
                      <a href="tel:+919176338223" className="se-dark-pill">
                        +91 91763 38223
                      </a>
                    </div>
                  </div>

                  <div className="se-left-bottom">
                    <h2 className="se-giant-title">
                      Every career
                      <br />
                      <span>starts with a plan.</span>
                    </h2>

                    <div className="se-socials">
                      <a href="#facebook" className="se-social-dot" aria-label="Facebook">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                        </svg>
                      </a>
                      <a href="#instagram" className="se-social-dot" aria-label="Instagram">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                      </a>
                      <a href="#linkedin" className="se-social-dot" aria-label="LinkedIn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </a>
                      <a href="#youtube" className="se-social-dot" aria-label="YouTube">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Dark Form Panel */}
                <div className="split-enquiry-right">
                  <h3 className="se-right-title">
                    <span>Which programme</span>
                    <br />
                    can we guide you with?
                  </h3>

                  {formSubmitted ? (
                    <div className="enquiry-thankyou" style={{ color: '#ffffff' }}>
                      <span className="thankyou-badge">✓</span>
                      <h4>Thank You, {formState.name}!</h4>
                      <p style={{ color: 'rgba(255,255,255,0.78)' }}>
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
                        <input
                          type="text"
                          placeholder="Your Name *"
                          aria-label="Student Name"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          required
                        />
                        <input
                          type="email"
                          placeholder="E-mail *"
                          aria-label="Email Address"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="se-form-row">
                        <input
                          type="tel"
                          placeholder="Phone *"
                          aria-label="Mobile Number"
                          value={formState.mobile}
                          onChange={(e) => setFormState({ ...formState, mobile: e.target.value })}
                          required
                        />

                        <div className="se-custom-dropdown">
                          <button
                            type="button"
                            className={`se-dropdown-trigger ${courseDropdownOpen ? 'open' : ''}`}
                            aria-expanded={courseDropdownOpen}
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
                      <textarea
                        rows={4}
                        className="se-textarea"
                        placeholder="Message"
                        aria-label="Message"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      />
                      {formError && <p className="enquiry-error">{formError}</p>}
                      <button type="submit" className="se-submit-btn">
                        Submit
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Aviation Footer */}
        </>
      )}
      <footer id="contact" className="avi-footer">
        <div className="avi-footer-oval" aria-hidden="true" />
        <div className="avi-footer-inner">
          <div className="avi-footer-top">
            <a href="#top" className="avi-footer-brand">
              <img src="/logo.svg" alt="MR International School of Excellence" />
            </a>
            {/* <button
              type="button"
              className="avi-footer-top-btn"
              aria-label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span />
              <span />
              <span />
            </button> */}
          </div>

          <div className="avi-footer-mid">
            <h2 className="avi-footer-giant">
              Take
              <br />
              Flight
            </h2>

            <div className="avi-footer-right">
              <p className="avi-footer-lead">
                Your Future Starts
                <br />
                With One Decision.
              </p>

              <div className="avi-footer-links">
                <div className="avi-footer-col">
                  <a href="#about">About</a>
                  <a href="#programmes">Programmes</a>
                  <a href="#uniform">Uniform</a>
                </div>
                <div className="avi-footer-col">
                  <a href="#training">Training</a>
                  <a href="#gallery">Gallery</a>
                  <a href="#contact">Contact</a>
                </div>
                <div className="avi-footer-col">
                  <a href="#courses">Cabin Crew</a>
                  <a href="#courses">Ground Academy</a>
                </div>
              </div>
            </div>
          </div>

          {/* Aircraft Image */}
          <div className="avi-plane-wrap" aria-hidden="true">
            <img src="/plane.png" alt="MR International Aircraft" className="avi-plane-img" />
            <div className="avi-plane-shadow" />
          </div>

          {/* Bottom 4-Column Campus & Contact Bar */}
          <div className="avi-footer-bottom">
            <div className="avi-info-item">
              <span>Campus</span>
              <strong>MAA</strong>
            </div>
            <div className="avi-info-item">
              <span>Megh Towers, 1st floor</span>
              <strong>Maduravoyal</strong>
            </div>
            <div className="avi-info-item">
              <span>Chennai</span>
              <strong>INDIA</strong>
            </div>
            <a href="tel:+919176338223" className="avi-info-item">
              <span>91763 38223</span>
              <strong>CALL</strong>
            </a>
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
  );
}

export default App;

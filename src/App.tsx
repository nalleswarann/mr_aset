import { useEffect, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { COURSES_DATA, FACILITIES_DATA } from './data/courses';
import { SITE_ROUTES } from './data/routes';
import { SubPageView } from './components/SubPageView';
import { AgencySection } from './components/AgencySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Parallax, Stagger, StaggerItem } from './components/ScrollFX';
import SmoothScroll, { ScrollReveal } from './components/SmoothScroll';
import './App.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Aviation', href: '#schools' },
  { label: 'Fashion', href: '#fashion-couture' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const AVIATION_STATS = [
  {
    pct: 'Pilot Training with ASET Flying School',
    desc: 'Explore pilot training pathways through the association with ASET Flying School, with access to DGCA ground classes and aviation learning.',
    tag: 'ASET Flying School',
  },
  {
    pct: 'DGCA Ground Classes',
    desc: 'Build your aviation knowledge through structured DGCA ground classes designed for aspiring pilots.',
    tag: 'DGCA Theory',
  },
  {
    pct: 'Aviation Industry Training',
    desc: 'Develop professional skills in airport and airline management, cabin crew operations, aviation hospitality and related fields.',
    tag: 'Industry Training',
  },
];

const FASHION_STATS = [
  {
    pct: 'Launching B.F.Tech – Bachelor of Fashion Technology',
    desc: 'Pursue fashion technology education through our B.F.Tech programme, designed to develop creative, technical and professional skills.',
    tag: 'B.F.Tech Programme',
  },
  {
    pct: 'Fashion Excellence with Darlins Production',
    desc: 'Gain creative exposure through the fashion expertise and industry association of Darlins Production.',
    tag: 'Darlins Production',
  },
  {
    pct: 'Styling, Modelling & Fashion Experience',
    desc: 'Explore fashion styling, modelling, merchandising and portfolio development through practical learning activities.',
    tag: 'Practical Studio',
  },
];

const FASHION_LOOKS = Array.from({ length: 15 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `/fashion/look-${num}.jpg`;
});

const AVIATION_PILLARS = [
  {
    key: 'CABIN_CREW',
    label: 'CABIN CREW',
    text: 'In-flight safety, service poise, and hospitality aligned with global airline standards.',
    img: '/course-2.jpg',
    pos: 'center 25%',
  },
  {
    key: 'PILOT_PREP',
    label: 'PILOT PREP',
    text: 'Focused DGCA ground training in air navigation, meteorology, and aviation regulations.',
    img: '/admissions-open.jpg',
    pos: 'center 30%',
  },
  {
    key: 'GROOMING',
    label: 'GROOMING',
    text: 'Airline-standard presentation, communication confidence, and mock interview mastery.',
    img: '/course-1.jpg',
    pos: 'center 25%',
  },
];

const MARQUEE_ROW_1: Array<{ src: string; alt: string; wide?: boolean }> = [
  { src: '/course-2.jpg', alt: 'Cabin crew training cohort', wide: true },
  { src: '/fashion/look-01.jpg', alt: 'Fashion studio look 01' },
  { src: '/fashion/look-02.jpg', alt: 'Fashion studio look 02' },
  { src: '/course-1.jpg', alt: 'DGCA ground academy classroom', wide: true },
  { src: '/fashion/look-03.jpg', alt: 'Fashion studio look 03' },
  { src: '/grooming-studio.jpg', alt: 'Grooming and etiquette studio' },
  { src: '/fashion/look-04.jpg', alt: 'Fashion studio look 04' },
  { src: '/fashion/look-05.jpg', alt: 'Fashion studio look 05' },
  { src: '/fashion-school.jpg', alt: 'School of Fashion showcase', wide: true },
  { src: '/fashion/look-06.jpg', alt: 'Fashion studio look 06' },
];

const MARQUEE_ROW_2: Array<{ src: string; alt: string; wide?: boolean }> = [
  { src: '/fashion/look-07.jpg', alt: 'Fashion studio look 07' },
  { src: '/course-3.jpg', alt: 'Campus leadership and uniform', wide: true },
  { src: '/fashion/look-08.jpg', alt: 'Fashion studio look 08' },
  { src: '/fashion/look-09.jpg', alt: 'Fashion studio look 09' },
  { src: '/admissions-open.jpg', alt: 'Aviation engine lab training' },
  { src: '/fashion/look-10.jpg', alt: 'Fashion studio look 10' },
  { src: '/fashion/look-11.jpg', alt: 'Fashion studio look 11' },
  { src: '/fashion/look-12.jpg', alt: 'Fashion studio look 12' },
  { src: '/fashion/look-13.jpg', alt: 'Fashion studio look 13' },
  { src: '/fashion/look-14.jpg', alt: 'Fashion studio look 14' },
  { src: '/fashion/look-15.jpg', alt: 'Fashion studio look 15' },
];

const SCHOOL_COURSES_DRAWER = {
  fashion: [
    {
      label: 'UG Programmes',
      courses: [
        { name: 'B.F.Tech — Bachelor of Fashion Technology', duration: '4 Years', eligibility: '+2 (any stream)' },
      ],
    },
    {
      label: 'Diploma Programmes',
      courses: [
        { name: 'Diploma in Fashion Styling and Model Arts', duration: '2 Years', eligibility: '+2 (any stream)' },
        { name: 'Diploma in Fashion Merchandising and Lifestyle Management', duration: '2 Years', eligibility: '+2 (any stream)' },
      ],
    },
  ],
  aviation: [
    {
      label: 'UG Programmes',
      courses: [
        { name: 'BBA — Airport and Airline Management', duration: '3 Years', eligibility: '+2 (any stream)' },
      ],
    },
    {
      label: 'Diploma Programmes',
      courses: [
        { name: 'Diploma in Air Hostess and Cabin Crew Management', duration: '1 Year', eligibility: '+2 (any stream)' },
        { name: 'Diploma in Aviation and Hospitality Management', duration: '1 Year', eligibility: '+2 (any stream)' },
        { name: 'Diploma in Aviation Journalism and Industrial Relations', duration: '1 Year', eligibility: '+2 (any stream)' },
      ],
    },
    {
      label: 'Other',
      courses: [
        { name: 'Pilot Training Program (CPL) — DGCA Ground Classes', duration: '6 Months', eligibility: '+2 with Physics & Maths' },
      ],
    },
  ],
};

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [showHeadline, setShowHeadline] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isWideNav, setIsWideNav] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [navHovered, setNavHovered] = useState(false);
  const [activeStat, setActiveStat] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [, setCardPhase] = useState<'aviation' | 'fashion'>('aviation');
  const [fashionSlots, setFashionSlots] = useState([0, 5, 10]);
  const [fashionTurn, setFashionTurn] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [tfeStep, setTfeStep] = useState(1);
  const tfeRef = useRef<HTMLElement>(null);
  const [openSchoolDrawer, setOpenSchoolDrawer] = useState<'fashion' | 'aviation' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!tfeRef.current) return;
      const rect = tfeRef.current.getBoundingClientRect();
      const total = tfeRef.current.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(Math.max(-rect.top / total, 0), 1);
      setTfeStep(p < 0.34 ? 1 : p < 0.68 ? 2 : 3);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [courseDropdownOpen, setCourseDropdownOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActivePillar((prev) => (prev + 1) % AVIATION_PILLARS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);
  const [bannerVideoIndex, setBannerVideoIndex] = useState(0);
  const [bannerVideoOpacity, setBannerVideoOpacity] = useState(1);
  const bannerVideoRef = useRef<HTMLVideoElement>(null);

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

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleVideoTimeUpdate = (e: SyntheticEvent<HTMLVideoElement>) => {
    const currentTime = e.currentTarget.currentTime;
    const shouldShow = currentTime >= 3;
    if (shouldShow !== showHeadline) {
      setShowHeadline(shouldShow);
    }
  };

  useEffect(() => {
    const video = bannerVideoRef.current;
    if (video) {
      video.load();
    }
  }, [bannerVideoIndex]);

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

  const bannerSources = bannerVideoIndex === 0 ? (
    <source src="/banner.mp4" type="video/mp4" />
  ) : (
    <>
      <source src="/banner2-720.mp4" media="(max-width: 767px)" type="video/mp4" />
      <source src="/banner2-1080.mp4" type="video/mp4" />
    </>
  );

  return (
    <SmoothScroll>
      <div className="page-wrapper">
        <div
          className="navbar-hover-trigger"
          onMouseEnter={() => setNavHovered(true)}
          onMouseLeave={() => setNavHovered(false)}
        />
        {/* Floating Navbar (always visible on subpages, scroll-revealed on home) */}
        <header className={`navbar ${showNav || navHovered || menuOpen || activeRoute ? 'navbar-visible' : ''} ${isWideNav || activeRoute ? 'navbar-wide' : ''}`}
          onMouseEnter={() => setNavHovered(true)}
          onMouseLeave={() => setNavHovered(false)}
        >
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
                    Dream Big
                    <br />
                    <span className="intro-title-accent">Fly High</span>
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
                    ref={bannerVideoRef}
                    className="video-player"
                    style={{ opacity: bannerVideoOpacity, transition: 'opacity 0.5s ease' }}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onTimeUpdate={handleVideoTimeUpdate}
                    onCanPlayThrough={() => {
                      bannerVideoRef.current?.play().catch(() => { });
                      setBannerVideoOpacity(1);
                    }}
                    onEnded={() => {
                      setBannerVideoOpacity(0);
                      window.setTimeout(() => {
                        setBannerVideoIndex((prev) => (prev === 0 ? 1 : 0));
                      }, 450);
                    }}
                  >
                    {bannerSources}
                  </video>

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
                    <h2 key={bannerVideoIndex} className="hero-headline">
                      <span className="hero-headline-top">Leading the</span>
                      <span className="hero-headline-bottom">
                        {bannerVideoIndex === 0 ? 'Future of Aviation' : 'Evolution of Style'}
                      </span>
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
                        Career-Focused Aviation and Fashion Institute in{' '}
                        <span className="title-red">Chennai</span>
                      </h2>
                    </ScrollReveal>
                    <p className="who-paragraph">
                      MR International School of Aviation brings together aviation education and fashion technology under one institution. In association with ASET College and Flying School for aviation, and Darlins Production for fashion, we offer specialised programmes, practical learning and industry-oriented exposure. Our aim is to help students develop professional skills, creativity and the knowledge needed to pursue career opportunities in the aviation and fashion industries.
                    </p>
                  </div>
                </div>

                <div className="who-numbers-wrap">
                  <span className="who-kicker">
                    <span className="who-kicker-dot" aria-hidden="true" />
                    BY THE NUMBERS
                  </span>
                  <Stagger className="who-numbers-grid" stagger={0.09}>
                    {[
                      { num: '100%', label: 'Placement Assistance' },
                      { num: '08', label: 'Career-Focused Programmes' },
                      { num: '03', label: 'Industry Associations' },
                      { num: '02', label: 'Specialised Schools' },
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
              className={`fashion-triptych-section has-school-drawer ${openSchoolDrawer === 'fashion' ? 'is-drawer-open' : ''}`}
              aria-label="School of Fashion lookbook"
              onMouseEnter={() => setOpenSchoolDrawer('fashion')}
              onMouseLeave={() => setOpenSchoolDrawer(null)}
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
                      <h2 className="fashion-triptych-title">School of <span className="title-amber">Fashion</span></h2>
                    </ScrollReveal>
                  </div>
                  <ScrollReveal className="fx-inline" delay={0.2}>
                    <button
                      type="button"
                      className="fashion-triptych-btn"
                      aria-expanded={openSchoolDrawer === 'fashion'}
                      onClick={() =>
                        setOpenSchoolDrawer((prev) => (prev === 'fashion' ? null : 'fashion'))
                      }
                    >
                      {openSchoolDrawer === 'fashion' ? 'Hide Courses' : 'View Courses'}{' '}
                      <span aria-hidden="true">{openSchoolDrawer === 'fashion' ? '×' : '→'}</span>
                    </button>
                  </ScrollReveal>
                </div>
              </div>

              <div className="school-overlay-drawer" aria-hidden={openSchoolDrawer !== 'fashion'}>
                <div className="school-overlay-drawer-inner">
                  <div className="school-overlay-drawer-head">
                    <h3>School of Fashion — Programmes</h3>
                    <button
                      type="button"
                      className="school-overlay-close"
                      aria-label="Close Fashion courses"
                      onClick={() => setOpenSchoolDrawer(null)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="school-overlay-cats">
                    {SCHOOL_COURSES_DRAWER.fashion.map((cat) => (
                      <div key={cat.label} className="school-overlay-cat">
                        <h4>{cat.label}</h4>
                        <ul>
                          {cat.courses.map((c) => (
                            <li key={c.name}>
                              <span className="sc-name">{c.name}</span>
                              <div className="sc-meta">
                                <span>{c.duration}</span>
                                <span>{c.eligibility}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Train. Fly. Excel. — Pinned Scroll-Step 3-Column Aviation Highlight */}
            <section id="train-fly-excel" ref={tfeRef} className="tfe-section" aria-label="Train Fly Excel">
              <div className="tfe-sticky">
                <div className="tfe-glow" aria-hidden="true" />
                <div className="tfe-container">
                  <div className="tfe-grid">
                    {/* Left */}
                    <div className="tfe-left">
                      <div className="tfe-trio">
                        <span className={`tfe-word ${tfeStep >= 1 ? 'is-active' : ''}`}>Train.</span>
                        <span className={`tfe-word tfe-red ${tfeStep >= 2 ? 'is-active' : ''}`}>Fly.</span>
                        <span className={`tfe-word ${tfeStep >= 3 ? 'is-active' : ''}`}>Excel.</span>
                      </div>
                    <p className="tfe-copy">
                      MR International School of Aviation prepares aspiring professionals for
                      successful aviation careers with industry-focused training in cabin crew,
                      grooming, safety, communication, and customer service.
                    </p>
                    <p className="tfe-copy">
                      From your first session to placement interviews, our experienced trainers
                      guide you at every step.
                    </p>
                    <div className="tfe-badge">
                      <span className="tfe-pill">FLIGHT · 01</span>
                      <span className="tfe-badge-text">
                        Your Journey <em>Begins Here.</em> <strong>Your Future Takes Flight.</strong>
                      </span>
                    </div>
                  </div>

                  {/* Center */}
                  <div className="tfe-center">
                    <div className="tfe-circle" aria-hidden="true" />
                    <img src="/lady.png" alt="MR International Cabin Crew" className="tfe-lady" />
                  </div>

                  {/* Right */}
                  <div className="tfe-right">
                    <h2 className="tfe-title">
                      Your Dream Career
                      <br />
                      <span className="tfe-red">Takes Flight.</span>
                    </h2>
                    <ul className="tfe-list">
                      <li>
                        <strong>Cabin Crew Training</strong> – Learn professional skills aligned with airline expectations.
                      </li>
                      <li>
                        <strong>Diverse Career Programmes</strong> – Explore Fashion, MBA and Ground Academy programmes.
                      </li>
                      <li>
                        <strong>Professional Grooming</strong> – Develop confidence, communication and presentation skills.
                      </li>
                      <li>
                        <strong>Interview Preparation</strong> – Get guided practice to prepare for aviation career opportunities.
                      </li>
                    </ul>
                    <a href="#admissions-enquiry" className="tfe-cta">
                      ENROL NOW
                    </a>
                  </div>
                </div>
              </div>
              </div>
            </section>

            {/* Aviation Vision / Mission / Strategy Showcase */}
            <section
              id="aviation-showcase"
              className={`avi-pillars-section has-school-drawer ${openSchoolDrawer === 'aviation' ? 'is-drawer-open' : ''}`}
              aria-label="Aviation vision, mission, and strategy"
              onMouseEnter={() => setOpenSchoolDrawer('aviation')}
              onMouseLeave={() => setOpenSchoolDrawer(null)}
            >
              {/* Crossfading Ken Burns Background Images */}
              <div className="avi-pillars-bgs" aria-hidden="true">
                {AVIATION_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.key}
                    className={`avi-pillars-bg ${activePillar === idx ? 'is-active' : ''}`}
                  >
                    <img
                      src={pillar.img}
                      alt=""
                      style={{ objectPosition: pillar.pos }}
                    />
                  </div>
                ))}
              </div>
              <div className="avi-pillars-scrim" aria-hidden="true" />

              <div className="avi-pillars-inner">
                <div className="avi-pillars-grid">
                  {/* Left Stacked Words */}
                  <div className="avi-pillars-left">
                    <span className="avi-pillars-our">AVIATION</span>
                    <div className="avi-pillars-words" role="tablist" aria-label="Aviation pillars">
                      {AVIATION_PILLARS.map((pillar, idx) => (
                        <button
                          key={`${pillar.key}-${activePillar === idx ? 'on' : 'off'}`}
                          type="button"
                          role="tab"
                          aria-selected={activePillar === idx}
                          className={`avi-pillar-word ${activePillar === idx ? 'is-active' : ''}`}
                          onClick={() => setActivePillar(idx)}
                        >
                          {pillar.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Animated Copy */}
                  <div className="avi-pillars-right">
                    <p key={`pcopy-${activePillar}`} className="avi-pillars-text">
                      {AVIATION_PILLARS[activePillar].text}
                    </p>
                    <button
                      type="button"
                      className="fashion-triptych-btn avi-drawer-trigger"
                      aria-expanded={openSchoolDrawer === 'aviation'}
                      onClick={() =>
                        setOpenSchoolDrawer((prev) => (prev === 'aviation' ? null : 'aviation'))
                      }
                    >
                      {openSchoolDrawer === 'aviation' ? 'Hide Courses' : 'View Courses'}{' '}
                      <span aria-hidden="true">{openSchoolDrawer === 'aviation' ? '×' : '→'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="school-overlay-drawer" aria-hidden={openSchoolDrawer !== 'aviation'}>
                <div className="school-overlay-drawer-inner">
                  <div className="school-overlay-drawer-head">
                    <h3>School of Aviation — Programmes</h3>
                    <button
                      type="button"
                      className="school-overlay-close"
                      aria-label="Close Aviation courses"
                      onClick={() => setOpenSchoolDrawer(null)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="school-overlay-cats">
                    {SCHOOL_COURSES_DRAWER.aviation.map((cat) => (
                      <div key={cat.label} className="school-overlay-cat">
                        <h4>{cat.label}</h4>
                        <ul>
                          {cat.courses.map((c) => (
                            <li key={c.name}>
                              <span className="sc-name">{c.name}</span>
                              <div className="sc-meta">
                                <span>{c.duration}</span>
                                <span>{c.eligibility}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Patronized By Section */}
            <section id="patrons" className="patrons-section" aria-label="Patronized by">
              <div className="patrons-container">
                <ScrollReveal>
                  <h2 className="patrons-title">Patronized <span className="title-red">by</span></h2>
                </ScrollReveal>
                <Stagger className="patrons-logos" stagger={0.12}>
                  <StaggerItem className="patron-logo">
                    <img
                      src="/aset-college-seal.webp"
                      alt="ASET College of Science and Technology"
                    />
                  </StaggerItem>
                  <StaggerItem className="patron-logo">
                    <img src="/aset-flying-school.webp" alt="ASET Flying School" />
                  </StaggerItem>
                  <StaggerItem className="patron-logo">
                    <img src="/darlins-production.webp" alt="Darlins Production" />
                  </StaggerItem>
                </Stagger>
              </div>
            </section>

            {/* Reference Images — Dual Opposing Marquee Slider */}
            <section
              id="reference-marquee"
              className="ref-marquee-section"
              aria-label="Aviation and fashion reference gallery"
            >
              <div className="ref-marquee-viewport">
                <div className="ref-marquee-track ref-marquee-ltr">
                  {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
                    <figure
                      key={`r1-${idx}`}
                      tabIndex={0}
                      className={`ref-marquee-card ${item.wide ? 'is-wide' : 'is-portrait'}`}
                    >
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              </div>

              <div className="ref-marquee-viewport">
                <div className="ref-marquee-track ref-marquee-rtl">
                  {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
                    <figure
                      key={`r2-${idx}`}
                      tabIndex={0}
                      className={`ref-marquee-card ${item.wide ? 'is-wide' : 'is-portrait'}`}
                    >
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </figure>
                  ))}
                </div>
              </div>
            </section>


            {/* Infographic Problem Section */}
            <section id="gallery" ref={readinessRef} className="readiness-section">
              <div className="readiness-sticky">
                <div className="readiness-container">
                  <div className="readiness-grid">
                    {/* Left: Aviation Excellence */}
                    <div className="readiness-stats">
                      <h3 className="readiness-col-heading">Aviation Excellence</h3>
                      {AVIATION_STATS.map((stat, idx) => (
                        <div
                          key={stat.pct}
                          className={`readiness-stat ${activeStat === idx ? 'is-focused' : 'is-blurred'}`}
                          onClick={() => setActiveStat(idx)}
                        >
                          <div className="readiness-stat-row">
                            <strong className="readiness-item-title">{stat.pct}</strong>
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

                    {/* Right: Fashion Technology */}
                    <div className="readiness-cards">
                      <h3 className="readiness-col-heading">Fashion Technology</h3>
                      <div className="readiness-card-set">
                        {FASHION_STATS.map((stat, idx) => (
                          <div
                            key={stat.pct}
                            className={`readiness-stat ${activeCard === idx ? 'is-focused' : 'is-blurred'}`}
                          >
                            <div className="readiness-stat-row">
                              <strong className="readiness-item-title">{stat.pct}</strong>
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
                    transform: `translateX(-${hScrollProgress * (window.innerWidth <= 900 ? 78 : 56)}%)`,
                  }}
                >
                  <div className="hscroll-panel hscroll-dark hscroll-intro">

                    <ScrollReveal>
                      <h2 className="hscroll-intro-title">
                        Explore Your Future
                        <br />
                        <span className="title-gold">Career Opportunities in</span>
                        <br />
                        <span className="title-red">Aviation & Fashion </span>
                      </h2>
                    </ScrollReveal>
                  </div>

                  {[
                    {
                      title: 'Pilot',
                      badge: 'Aviation',
                      img: '/admissions-open.jpg',
                      desc: 'Build a career in aircraft operations after completing the required DGCA training and licensing.',
                      tags: ['DGCA Pathway', 'CPL Ground'],
                      route: '/ground-academy-cpl',
                    },
                    {
                      title: 'Air Hostess / Cabin Crew',
                      badge: 'Aviation',
                      img: '/course-2.jpg',
                      desc: 'Work with airlines in passenger service, in-flight safety and hospitality.',
                      tags: ['In-Flight Safety', '1 Year'],
                      route: '/cabin-crew-training',
                    },
                    {
                      title: 'Airport Operations Executive',
                      badge: 'Aviation',
                      img: '/course-1.jpg',
                      desc: 'Support airport operations, passenger handling and ground services.',
                      tags: ['Ground Services', 'UG / Diploma'],
                      route: '/industry-integrated-mba',
                    },
                    {
                      title: 'Fashion Designer',
                      badge: 'Fashion',
                      img: '/fashion-school.jpg',
                      desc: 'Create clothing concepts, designs and garment collections.',
                      tags: ['B.F.Tech', 'Design Studio'],
                      route: '/fashion-and-styling',
                    },
                    {
                      title: 'Fashion Stylist & Model',
                      badge: 'Fashion',
                      img: '/fashion/look-04.jpg',
                      desc: 'Explore styling, modelling, fashion shows and photoshoots.',
                      tags: ['Runway', 'Portfolio'],
                      route: '/fashion-and-styling',
                    },
                    {
                      title: 'Fashion Merchandiser',
                      badge: 'Fashion',
                      img: '/fashion/look-08.jpg',
                      desc: 'Coordinate fashion products, collections and retail merchandising.',
                      tags: ['Retail Ops', '2 Years'],
                      route: '/school-of-fashion',
                    },
                  ].map((card) => (
                    <article key={card.title} className="hscroll-panel hscroll-glass-card">
                      <img src={card.img} alt={card.title} className="hscroll-glass-bg" />
                      <div className="hscroll-glass-scrim" aria-hidden="true" />
                      <div className="hscroll-glass-content">
                        <div className="hscroll-glass-head">
                          <h3>{card.title}</h3>
                          <span className="hscroll-glass-badge">{card.badge}</span>
                        </div>
                        <p>{card.desc}</p>
                        <div className="hscroll-glass-tags">
                          {card.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="hscroll-glass-btn"
                          onClick={() => navigateTo(card.route)}
                        >
                          Explore Programme
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Schools, Vision & Mission Section */}
            <section id="schools" className="schools-section">
              <div className="schools-container">
                <div className="schools-header">
                  <ScrollReveal>
                    <span className="schools-kicker">CHOOSE YOUR CAREER PATH</span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.08}>
                    <h2 className="schools-title">Two Specialised Schools.
                      <span className="title-red">Two Paths to Your Future.</span></h2>
                  </ScrollReveal>
                </div>

                <div className="schools-grid">
                  <div className="school-card school-aviation">
                    <span className="school-badge">School of Aviation</span>
                    <h3>Begin Your Journey Towards a Career in <span className="title-gold">Aviation</span></h3>

                    <button
                      type="button"
                      className="school-btn"
                      onClick={() => handleCourseEnquiry('Cabin Crew Training', 'School of Aviation')}
                    >
                      Apply Today!
                    </button>
                  </div>

                  <div className="school-card school-fashion">
                    <span className="school-badge">School of Fashion</span>
                    <h3><span className="title-red">Turn Your Passion for </span> Fashion into a Profession.</h3>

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
                      Apply Today!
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
                    <h3>Our <span className="title-gold">Vision</span></h3>
                  </div>
                  <p>
                    To shape skilled professionals for the future of aviation and fashion.
                  </p>
                </Parallax>

                <Parallax className="vm-block vm-mission" distance={28}>
                  <div className="vm-frame">
                    <h3>Our <span className="title-gold">Mission</span></h3>
                  </div>
                  <p>
                    To deliver practical, industry-focused education that turns student ambitions into career opportunities.
                  </p>
                </Parallax>
              </div>
            </section>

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
                            <h3>
                              {f.title.split(' ').slice(0, -1).join(' ')}{' '}
                              <span className="title-red-bright">
                                {f.title.split(' ').slice(-1)}
                              </span>
                            </h3>
                          </div>
                        </article>
                      </Parallax>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Honours & Milestones (auto-sliding quote cards) */}
            <TestimonialsSection />

            {/* Admissions & Enquiry Form Section */}
            <section id="admissions-enquiry" className="split-enquiry-section">
              <div className="split-enquiry-container">
                <div className="split-enquiry-shell">
                  {/* Left Brand Panel */}
                  <div className="split-enquiry-left">
                    <div className="se-left-bottom">
                      <span className="se-pill">Admissions Open 2026</span>
                      <h2 className="se-giant-title">Start your <span className="title-gold">Journey</span></h2>
                    </div>
                  </div>

                  {/* Right White Form Panel */}
                  <div className="split-enquiry-right">
                    <h3 className="se-right-title">Join <span className="title-red">Us</span></h3>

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
                          href="https://wa.me/918015353223"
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
            </div>

            <nav className="avi-footer-col avi-footer-col-explore" aria-label="Explore">
              <span className="avi-footer-col-title">Explore</span>
              <a href="#about">About</a>
              <a href="#courses">Programmes</a>
              <a href="#gallery">Gallery</a>
            </nav>

            <nav className="avi-footer-col avi-footer-col-schools" aria-label="Schools">
              <span className="avi-footer-col-title">Schools</span>
              <a href="#schools">Aviation</a>
              <a href="#fashion-couture">Fashion</a>
              <a href="#admissions-enquiry">Admissions</a>
              <a href="#faq">FAQ</a>
            </nav>

            <div className="avi-footer-col avi-footer-col-contact">
              <span className="avi-footer-col-title">Contact</span>
              <a href="tel:+918015353223">+91 80153 53223</a>
              <a href="mailto:admissions@mrschoolofaviation.com">admissions@mrschoolofaviation.com</a>
              <span className="avi-footer-addr">Megh Towers, 1st Floor, Maduravoyal, Chennai - 600095</span>
            </div>

            <a href="#top" className="avi-footer-top-btn">
              Back to top
              <span className="avi-footer-top-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </span>
            </a>

            <div className="avi-footer-meta">
              <span className="avi-footer-copy">
                © 2026. Designed by IndiaFloats
              </span>
            </div>
          </div>
        </footer>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/918015353223"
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
    </SmoothScroll>
  );
}

export default App;

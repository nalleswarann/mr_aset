import { useEffect, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { COURSES_DATA } from './data/courses';
import { SITE_ROUTES } from './data/routes';
import { SubPageView } from './components/SubPageView';
// import { TestimonialsSection } from './components/TestimonialsSection';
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
  const [, setActiveCard] = useState(0);
  const [, setCardPhase] = useState<'aviation' | 'fashion'>('aviation');
  const [fashionSlots, setFashionSlots] = useState([0, 5, 10]);
  const [fashionTurn, setFashionTurn] = useState(0);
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
    if (bannerVideoIndex === 0) {
      const video = bannerVideoRef.current;
      if (video) {
        video.load();
      }
      return;
    }
    setBannerVideoOpacity(1);
  }, [bannerVideoIndex]);

  const toggleBannerSlide = () => {
    setBannerVideoOpacity(0);
    window.setTimeout(() => {
      setBannerVideoIndex((prev) => (prev === 0 ? 1 : 0));
    }, 300);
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

  const bannerSources = <source src="/banner.mp4" type="video/mp4" />;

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
                  {bannerVideoIndex === 0 ? (
                    <video
                      ref={bannerVideoRef}
                      className="video-player"
                      style={{
                        opacity: bannerVideoOpacity,
                        transform: bannerVideoOpacity === 1 ? 'scale(1)' : 'scale(1.04)',
                        filter: bannerVideoOpacity === 1 ? 'blur(0px)' : 'blur(6px)',
                        transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s ease',
                      }}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onTimeUpdate={handleVideoTimeUpdate}
                      onCanPlayThrough={() => {
                        bannerVideoRef.current?.play().catch(() => { });
                        setBannerVideoOpacity(1);
                      }}
                    >
                      {bannerSources}
                    </video>
                  ) : (
                    <>
                      <picture className="hero-fashion-banner-bg" aria-hidden="true">
                        <source media="(max-width: 767px)" srcSet="/fashion-hero-banner-mobile.jpg" />
                        <img
                          src="/fashion-hero-banner.jpg"
                          alt=""
                          className="video-player hero-fashion-banner-bg"
                          style={{
                            opacity: bannerVideoOpacity,
                            transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                        />
                      </picture>
                      <picture className="video-player hero-fashion-banner-picture">
                        <source media="(max-width: 767px)" srcSet="/fashion-hero-banner-mobile.jpg" />
                        <img
                          src="/fashion-hero-banner.jpg"
                          alt="School of Fashion showcase"
                          className="video-player hero-fashion-banner-img"
                          style={{
                            opacity: bannerVideoOpacity,
                            transform: bannerVideoOpacity === 1 ? 'scale(1)' : 'scale(1.04)',
                            filter: bannerVideoOpacity === 1 ? 'blur(0px)' : 'blur(6px)',
                            transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s ease',
                          }}
                        />
                      </picture>
                    </>
                  )}

                  {/* Darker atmospheric layers (aviation video only) */}
                  {bannerVideoIndex === 0 && (
                    <>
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
                    </>
                  )}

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

                  {/* Manual Left / Right Slide Controls */}
                  <button
                    type="button"
                    className="hero-slide-arrow is-prev"
                    aria-label="Previous banner slide"
                    onClick={toggleBannerSlide}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="hero-slide-arrow is-next"
                    aria-label="Next banner slide"
                    onClick={toggleBannerSlide}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {/* Fullscreen Takeoff Headline (aviation video only) */}
                  {bannerVideoIndex === 0 && (
                    <div
                      className={`hero-headline-wrap ${showHeadline && isExpanded ? 'visible' : ''}`}
                    >
                      <h2 className="hero-headline">
                        <span className="hero-headline-top">Leading the</span>
                        <span className="hero-headline-bottom">Future of Aviation</span>
                      </h2>
                    </div>
                  )}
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

                  <div className="who-right-cards" aria-label="Aviation and Fashion highlights">
                    <div className="who-img-card">
                      <img
                        src="/who-aviation.jpg"
                        alt="School of Aviation students"
                        loading="lazy"
                      />
                      <span className="who-img-card-label">School of Aviation</span>
                    </div>
                    <div className="who-img-card">
                      <img
                        src="/fashion/look-02.jpg"
                        alt="School of Fashion showcase"
                        loading="lazy"
                      />
                      <span className="who-img-card-label is-gold">School of Fashion</span>
                    </div>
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

            {/* Horizontal Scroll-Driven Showcase Section */}
            <section id="courses" ref={hScrollRef} className="hscroll-section">
              <div className="hscroll-sticky">
                <div
                  className="hscroll-track"
                  style={{
                    transform: `translate3d(-${hScrollProgress * (window.innerWidth <= 900 ? 84 : 58)}%, 0, 0)`,
                  }}
                >
                  <div className="hscroll-panel hscroll-dark hscroll-intro">

                    <ScrollReveal>
                      <h2 className="hscroll-intro-title">
                        <span className="title-gold">School of</span>
                        <br />
                        <span className="title-red">Aviation </span>
                      </h2>
                    </ScrollReveal>
                  </div>

                  {[
                    {
                      title: 'BBA — Airport and Airline Management',
                      badge: 'Aviation',
                      img: '/aviation-zip/Aviation%20Academy%20Corridor%20Conversations.png',
                      desc: '3 Years | +2 (any stream)',
                      tags: ['UG Programme', '3 Years'],
                      route: '/industry-integrated-mba',
                    },
                    {
                      title: 'Diploma in Air Hostess and Cabin Crew Management',
                      badge: 'Aviation',
                      img: '/aviation-zip/Coordinated%20Hospitality%20Team%20Portrait.png',
                      desc: '1 Year | +2 (any stream)',
                      tags: ['Diploma', '1 Year'],
                      route: '/cabin-crew-training',
                    },
                    {
                      title: 'Diploma in Aviation and Hospitality Management',
                      badge: 'Aviation',
                      img: '/aviation-zip/Professional%20Uniform%20Team%20Portrait.png',
                      desc: '1 Year | +2 (any stream)',
                      tags: ['Diploma', '1 Year'],
                      route: '/industry-integrated-mba',
                    },
                    {
                      title: 'Diploma in Aviation Journalism and Industrial Relations',
                      badge: 'Aviation',
                      img: '/aviation-zip/Cadet%20Team%20in%20a%20Modern%20Corridor.png',
                      desc: '1 Year | +2 (any stream)',
                      tags: ['Diploma', '1 Year'],
                      route: '/industry-integrated-mba',
                    },
                    {
                      title: 'Pilot Training Program (CPL) — DGCA Ground Classes',
                      badge: 'Aviation',
                      img: '/aviation-zip/Six-Person%20Pilot%20Uniform%20Portrait.png',
                      desc: '6 Months | +2 with Physics & Maths',
                      tags: ['CPL', '6 Months'],
                      route: '/ground-academy-cpl',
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
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            {/* International School of Fashion — 3-Column Editorial Triptych */}

            <div className="fashion-section-banner">
              <h2 className="fashion-section-banner-title">
                School of <span className="fashion-section-banner-accent">Fashion</span>
              </h2>
            </div>
            <section
              id="fashion-couture"
              className={`fashion-triptych-section has-school-drawer ${openSchoolDrawer === 'fashion' ? 'is-drawer-open' : ''}`}
              aria-label="School of Fashion lookbook"
              onMouseEnter={() => setOpenSchoolDrawer('fashion')}
              onMouseLeave={() => setOpenSchoolDrawer(null)}
            >
              <div className="fashion-triptych-grid">
                {(() => {
                  const fashionItems = SCHOOL_COURSES_DRAWER.fashion.flatMap((cat) =>
                    cat.courses.map((c) => ({ ...c, category: cat.label }))
                  );
                  const dotColors = ['#8e8e93', '#f59e0b', '#6366f1'];
                  return fashionSlots.map((imgIdx, idx) => {
                    const course = fashionItems[idx];
                    const dot = dotColors[idx % dotColors.length];
                    return (
                      <div key={idx} className="fashion-triptych-panel">
                        <Parallax className="fx-media" distance={18 + idx * 6}>
                          <img
                            key={`trip-${idx}-${imgIdx}`}
                            src={FASHION_LOOKS[imgIdx]}
                            alt={`School of Fashion editorial look ${imgIdx + 1}`}
                            className={`fashion-mag-fade ${fashionTurn % 3 === idx ? 'fashion-triptych-active' : ''}`}
                          />
                        </Parallax>
                        {course && (
                          <div className="panel-dd-wrap">
                            <div className="school-dd-menu panel-dd-menu">
                              <div className="school-dd-item is-active">
                                <span className="school-dd-left">
                                  <span className="school-dd-dot" style={{ backgroundColor: dot }} />
                                  <span className="school-dd-label panel-dd-course-name">{course.name}</span>
                                </span>
                                <svg
                                  className="school-dd-check"
                                  width="15"
                                  height="15"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </div>
                              <div className="school-dd-item panel-dd-meta-row">
                                <span className="panel-dd-meta-chip">
                                  <span className="school-dd-dot" style={{ backgroundColor: '#10b981' }} />
                                  <span>{course.duration}</span>
                                </span>
                                <span className="panel-dd-meta-chip">
                                  <span className="school-dd-dot" style={{ backgroundColor: '#f59e0b' }} />
                                  <span>{course.eligibility}</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  });
                })()}
              </div>
            </section>

            {/* Patronized By Section */}
            <section id="patrons" className="patrons-section patrons-clean" aria-label="Patronized by">
              <div className="patrons-container">
                <ScrollReveal>
                  <h2 className="patrons-title">Patronized <span className="title-red">by</span></h2>
                </ScrollReveal>
                {/* <p className="patrons-subtitle">
                  Backed by trusted institutions and industry leaders in aviation and fashion.
                </p> */}
              </div>
              <div className="patrons-marquee-wrap">
                <div className="patrons-marquee-track">
                  {[
                    { src: '/aset-college-seal.webp', alt: 'ASET College of Science and Technology' },
                    { src: '/aset-flying-school.webp', alt: 'ASET Flying School' },
                    { src: '/darlins-production.webp', alt: 'Darlins Production' },
                    { src: '/aset-college-seal.webp', alt: 'ASET College of Science and Technology' },
                    { src: '/aset-flying-school.webp', alt: 'ASET Flying School' },
                    { src: '/darlins-production.webp', alt: 'Darlins Production' },
                    { src: '/aset-college-seal.webp', alt: 'ASET College of Science and Technology' },
                    { src: '/aset-flying-school.webp', alt: 'ASET Flying School' },
                    { src: '/darlins-production.webp', alt: 'Darlins Production' },
                    { src: '/aset-college-seal.webp', alt: 'ASET College of Science and Technology' },
                    { src: '/aset-flying-school.webp', alt: 'ASET Flying School' },
                    { src: '/darlins-production.webp', alt: 'Darlins Production' },
                  ].map((logo, idx) => (
                    <div key={`${logo.alt}-${idx}`} className="patrons-marquee-item">
                      <img src={logo.src} alt={logo.alt} />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Reference Showcase — Warm Gradient + 3 Glass Cards + Marquee */}
            <section
              id="reference-marquee"
              className="ref-marquee-section ref-editorial-section"
              aria-label="Aviation and fashion highlights"
            >
              <div className="ref-editorial-inner">
                <div className="ref-editorial-head">
                  {/* <span className="ref-editorial-kicker">MR INTERNATIONAL</span> */}
                  <h2 className="ref-editorial-title">
                    Two schools.
                    <br />
                    <span className="ref-editorial-title-soft">Built for your career.</span>
                  </h2>
                </div>

                <div className="ref-editorial-marquee">
                  <div className="ref-editorial-track">
                    {[
                      { title: 'School of Aviation', img: '/aviation-zip/Aviation%20Academy%20Corridor%20Conversations.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'School of Fashion', img: '/fashion/look-02.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Pilot Training', img: '/aviation-zip/Six-Person%20Pilot%20Uniform%20Portrait.png', href: '#pilot-hands-on', cls: 'is-horizontal' },
                      { title: 'Model Workshop', img: '/aviation-zip/Aviation%20Classroom%20Model%20Workshop.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'Editorial Styling', img: '/fashion/look-04.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Hospitality Training', img: '/aviation-zip/Coordinated%20Hospitality%20Team%20Portrait.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'Fashion Showcases', img: '/fashion/look-09.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Propeller & Engine', img: '/aviation-zip/Engineering%20Students%20Inspecting%20a%20Red%20Propeller%20Engine.png', href: '#schools', cls: 'is-horizontal' },
                    ].concat([
                      { title: 'School of Aviation', img: '/aviation-zip/Aviation%20Academy%20Corridor%20Conversations.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'School of Fashion', img: '/fashion/look-02.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Pilot Training', img: '/aviation-zip/Six-Person%20Pilot%20Uniform%20Portrait.png', href: '#pilot-hands-on', cls: 'is-horizontal' },
                      { title: 'Model Workshop', img: '/aviation-zip/Aviation%20Classroom%20Model%20Workshop.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'Editorial Styling', img: '/fashion/look-04.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Hospitality Training', img: '/aviation-zip/Coordinated%20Hospitality%20Team%20Portrait.png', href: '#schools', cls: 'is-horizontal' },
                      { title: 'Fashion Showcases', img: '/fashion/look-09.jpg', href: '#fashion-couture', cls: 'is-vertical' },
                      { title: 'Propeller & Engine', img: '/aviation-zip/Engineering%20Students%20Inspecting%20a%20Red%20Propeller%20Engine.png', href: '#schools', cls: 'is-horizontal' },
                    ]).map((card, idx) => (
                      <a key={`${card.title}-${idx}`} href={card.href} className={`ref-editorial-card ${card.cls}`} aria-label={card.title}>
                        <img
                          src={card.img}
                          alt={card.title}
                          className="ref-editorial-card-bg"
                          loading="lazy"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Unified Side-by-Side: Train. Fly. Excel. (Aviation) & Launching B.F.Tech (Fashion) */}
            <div className="fashion-section-banner">
              <h2 className="fashion-section-banner-title">
                India’s Emerging Hub for{' '}
                <span className="fashion-section-banner-accent">Aviation</span> and{' '}
                <span style={{ color: '#d4891a' }}>Fashion</span>
              </h2>
            </div>

            <section
              id="train-fly-excel"
              ref={tfeRef}
              className="dual-feature-section"
              aria-label="Aviation and Fashion Highlights"
            >
              <div className="dual-feature-grid">
                {/* Left Half: Aviation — Train. Fly. Excel. */}
                <article className="dual-feature-panel is-aviation">
                  <div className="dual-feature-content">
                    {/* <span className="dual-feature-kicker">School of Aviation</span> */}
                    <div className="dual-feature-trio">
                      <span className={tfeStep >= 1 ? 'is-on' : ''}>Train.</span>{' '}
                      <span className={`accent-red ${tfeStep >= 2 ? 'is-on' : ''}`}>Fly.</span>{' '}
                      <span className={tfeStep >= 3 ? 'is-on' : ''}>Excel.</span>
                    </div>
                    <h2 className="dual-feature-title">Your Dream Career Starts Here.</h2>
                    <a href="#admissions-enquiry" className="dual-feature-cta is-red">
                      Enrol Now →
                    </a>
                  </div>
                  <div className="dual-feature-media">
                    <img src="/lady.png" alt="MR International Cabin Crew" />
                  </div>
                </article>

                {/* Right Half: Fashion — India's Emerging Fashion Institute */}
                <article className="dual-feature-panel is-fashion">
                  <div className="dual-feature-content">
                    <h2 className="dual-feature-title is-lg">
                      Launching first time in
                      <br />
                      <span className="accent-amber">Chennai</span>
                    </h2>
                    <button
                      type="button"
                      className="dual-feature-cta is-amber"
                      onClick={() => navigateTo('/school-of-fashion')}
                    >
                      Explore Fashion →
                    </button>
                  </div>
                  <div className="dual-feature-media">
                    <img src="/fashion-cutout.png" alt="Bachelor of Fashion Technology" />
                  </div>
                </article>
              </div>
            </section>

            {/* Hands-on Pilot Training Section */}
            <section
              id="pilot-hands-on"
              className="pilot-handson-section"
              aria-label="Hands on training for pilot training"
            >
              <div className="pilot-handson-inner">
                <div className="pilot-handson-copy">
                  <ScrollReveal>
                    <span className="pilot-handson-kicker">PILOT TRAINING PROGRAMME</span>
                  </ScrollReveal>
                  <ScrollReveal delay={0.08}>
                    <h2 className="pilot-handson-title">
                      Hands-On Training for <span className="title-red">Pilot Training</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={0.14}>
                    <p className="pilot-handson-desc">
                      Structured DGCA ground classes, cockpit familiarisation, and flight readiness
                      mentoring designed to prepare aspiring pilots for commercial aviation careers.
                    </p>
                  </ScrollReveal>
                </div>

                <ScrollReveal delay={0.18} className="pilot-handson-media-wrap">
                  <div className="pilot-handson-media">
                    <img
                      src="/pilot-hands-on.jpg"
                      alt="Hands-on pilot training with ASET Flying School"
                    />
                  </div>
                </ScrollReveal>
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
                            className={`readiness-stat ${activeStat === idx ? 'is-focused' : 'is-blurred'}`}
                            onClick={() => setActiveStat(idx)}
                          >
                            <div className="readiness-stat-row">
                              <strong className="readiness-item-title">{stat.pct}</strong>
                              <span className="readiness-connector" aria-hidden="true" />
                            </div>
                            <span className="readiness-tag">{stat.tag}</span>
                          </div>
                        ))}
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
                      Student <span>Life</span>
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal className="fx-inline" delay={0.1}>
                    <button
                      type="button"
                      className="facilities-cats-pill"
                      onClick={() => navigateTo('/student-life')}
                    >
                      Explore student life
                    </button>
                  </ScrollReveal>
                </div>

                <div className="facilities-cats-grid student-life-grid">
                  {[
                    { num: '01', title: 'Industrial Visits & Training', src: '/aviation-zip/Engineering%20Students%20Inspecting%20a%20Red%20Propeller%20Engine.png', pos: 'center top' },
                    { num: '02', title: 'ATC Visits', src: '/aviation-zip/Aviation%20Engineering%20Lab%20Team.png', pos: 'center top' },
                    { num: '03', title: 'Real Time Fashion Show Exposures', src: '/fashion/look-15.jpg', pos: 'center top' },
                    { num: '04', title: 'Styling Assignments', src: '/fashion/look-04.jpg', pos: 'center top' },
                    { num: '05', title: 'Culturals', src: '/fashion/look-09.jpg', pos: 'center top' },
                    { num: '06', title: 'Events and Symposium', src: '/aviation-zip/Confident%20Team%20Portrait%20with%20Thumbs-Up.png', pos: 'center top' },
                    { num: '07', title: 'Education Trip', src: '/aviation-zip/Aviation%20Classroom%20Model%20Workshop.png', pos: 'center top' },
                    { num: '08', title: 'Sports', src: '/fashion/look-06.jpg', pos: 'center top' },
                  ].map((item, idx) => (
                    <Parallax key={item.num} className="fx-cell" distance={[18, 10, 16, 12][idx % 4]}>
                      <article
                        className="facilities-cat-card"
                        style={{ backgroundColor: '#141416' }}
                        onClick={() => navigateTo('/student-life')}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          className="facilities-cat-img"
                          style={{ objectPosition: item.pos }}
                        />
                        <div className="facilities-cat-scrim" aria-hidden="true" />
                        <span className="facilities-cat-arrow" aria-hidden="true">
                          ↗
                        </span>
                        <div className="facilities-cat-body">
                          <h3>{item.title}</h3>
                        </div>
                      </article>
                    </Parallax>
                  ))}
                </div>
              </div>
            </section>

            {/* Honours & Milestones (auto-sliding quote cards) */}
            {/* Honours & Milestones — temporarily hidden (restore anytime) */}
            {/* <TestimonialsSection /> */}

            {/* Frequently Asked Questions */}
            <FaqSection />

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

          </>
        )}
        <footer id="contact" className="avi-footer">
          <div className="avi-footer-card">
            <img
              src="/footer-aeroplane.png"
              alt=""
              aria-hidden="true"
              className="avi-footer-plane"
            />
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
                &copy; 2026. Designed by IndiaFloats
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

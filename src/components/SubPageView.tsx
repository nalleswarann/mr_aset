import { useState, type FormEvent } from 'react';
import { COURSES_DATA, FACILITIES_DATA, FAQS_DATA, TESTIMONIALS_DATA } from '../data/courses';

export interface PageRoute {
  path: string;
  title: string;
  kicker: string;
  subtitle: string;
  courseNum?: string;
}

export const SITE_ROUTES: PageRoute[] = [
  {
    path: '/about',
    title: 'About Us',
    kicker: 'MR INTERNATIONAL SCHOOL OF AVIATION',
    subtitle: 'Shaping confident aviation and fashion professionals in Maduravoyal, Chennai - 600095.',
  },
  {
    path: '/school-of-aviation',
    title: 'School of Aviation',
    kicker: 'AVIATION ACADEMY · CHENNAI',
    subtitle: 'Cabin Crew Training, Industry-Integrated MBA, and DGCA CPL Ground Preparation.',
  },
  {
    path: '/school-of-fashion',
    title: 'School of Fashion',
    kicker: 'FASHION & STYLING · CHENNAI',
    subtitle: 'University-Approved Vocational Programme in Fashion & Styling.',
  },
  {
    path: '/cabin-crew-training',
    title: 'Cabin Crew Training',
    kicker: 'SCHOOL OF AVIATION · MOST POPULAR',
    subtitle: 'Industry-focused cabin safety, hospitality, grooming, and airline interview coaching.',
    courseNum: '01',
  },
  {
    path: '/industry-integrated-mba',
    title: 'Industry-Integrated MBA (2 Years)',
    kicker: 'SCHOOL OF AVIATION · MANAGEMENT',
    subtitle: '2-year management programme tailored for airport operations and corporate leadership.',
    courseNum: '02',
  },
  {
    path: '/ground-academy-cpl',
    title: 'Ground Academy – CPL Preparation (6 Months)',
    kicker: 'SCHOOL OF AVIATION · DGCA',
    subtitle: 'Structured 6-month ground school for DGCA Air Navigation, Meteorology & Regulations.',
    courseNum: '03',
  },
  {
    path: '/fashion-and-styling',
    title: 'Fashion & Styling',
    kicker: 'SCHOOL OF FASHION · UNIVERSITY-APPROVED',
    subtitle: 'Practical garment design, personal styling, draping, and portfolio development.',
    courseNum: '04',
  },
  {
    path: '/admissions',
    title: 'Admissions',
    kicker: 'NOW BOARDING · CHENNAI CAMPUS',
    subtitle: '4-step admission process, eligibility guidelines, and direct enquiry.',
  },
  {
    path: '/student-life',
    title: 'Student Life',
    kicker: 'CAMPUS & FACILITIES',
    subtitle: 'Grooming studios, DGCA classrooms, mock interviews, and student experiences.',
  },
  {
    path: '/career-opportunities',
    title: 'Career Opportunities',
    kicker: 'PLACEMENT & PATHWAYS',
    subtitle: 'From domestic and international airlines to luxury fashion houses.',
  },
  {
    path: '/news-and-events',
    title: 'News & Events',
    kicker: 'CAMPUS UPDATES',
    subtitle: 'Upcoming batches, aviation workshops, and fashion showcase announcements.',
  },
  {
    path: '/contact',
    title: 'Contact Us',
    kicker: 'MEGH TOWERS · MADURAVOYAL, CHENNAI',
    subtitle: 'Visit our campus or call +91 80153 53223 for admissions counselling.',
  },
];

interface SubPageViewProps {
  route: PageRoute;
  onNavigate: (path: string) => void;
}

export function SubPageView({ route, onNavigate }: SubPageViewProps) {
  const course = route.courseNum
    ? COURSES_DATA.find((c) => c.num === route.courseNum)
    : undefined;

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="subpage-shell">
      <section className="subpage-hero">
        <div className="schools-container">
          <button type="button" className="subpage-back" onClick={() => onNavigate('/')}>
            ← Back to Home
          </button>
          <span className="schools-kicker">{route.kicker}</span>
          <h1 className="subpage-title">
            {route.title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="title-red">{route.title.split(' ').slice(-1)}</span>
          </h1>
          <p className="subpage-subtitle">{route.subtitle}</p>
        </div>
      </section>

      <section className="subpage-body">
        <div className="schools-container">
          {course ? (
            <div className="subpage-course-grid">
              <div className="subpage-course-main">
                <img src={course.img} alt={course.title} className="subpage-course-img" />
                <h2>Course Overview</h2>
                <p>{course.overview || course.desc}</p>
                <h3>Learning Approach</h3>
                <p>{course.learningApproach || course.learn}</p>
                <h3>Programme Highlights</h3>
                <ul className="subpage-list">
                  {course.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <h3>Skills You Will Develop</h3>
                <div className="subpage-chips">
                  {course.skills.map((s) => (
                    <span key={s} className="subpage-chip">
                      {s}
                    </span>
                  ))}
                </div>
                <h3>Career Opportunities</h3>
                <ul className="subpage-list">
                  {course.careers.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <aside className="subpage-sidebar">
                <div className="subpage-info-card">
                  <h4>Quick Facts</h4>
                  <p>
                    <strong>School:</strong> {course.school}
                  </p>
                  <p>
                    <strong>Duration:</strong> {course.duration}
                  </p>
                  <p>
                    <strong>Eligibility:</strong> {course.eligibility}
                  </p>
                  <p>
                    <strong>Campus:</strong> Maduravoyal, Chennai - 600095
                  </p>
                </div>

                <div className="enquiry-form-card">
                  <h3>Enquire for {course.title}</h3>
                  {submitted ? (
                    <div className="enquiry-thankyou">
                      <span className="thankyou-badge">✓</span>
                      <h4>Thank You, {name}!</h4>
                      <p>Our admissions team will contact you at {mobile}.</p>
                    </div>
                  ) : (
                    <form className="enquiry-form" onSubmit={handleSubmit}>
                      <input
                        type="text"
                        placeholder="Student Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Mobile Number *"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email Address *"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="enquiry-submit">
                        Apply Now →
                      </button>
                    </form>
                  )}
                </div>
              </aside>
            </div>
          ) : (
            <div className="subpage-general">
              <div className="facilities-grid">
                {FACILITIES_DATA.map((f) => (
                  <article key={f.num} className="facility-card">
                    <span className="facility-num">{f.num}</span>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </article>
                ))}
              </div>

              <div className="testimonials-grid" style={{ marginTop: 32 }}>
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

              <div className="faq-list" style={{ marginTop: 36 }}>
                {FAQS_DATA.map((faq) => (
                  <div key={faq.q} className="faq-item">
                    <div className="faq-q">
                      <span>{faq.q}</span>
                    </div>
                    <p className="faq-a">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

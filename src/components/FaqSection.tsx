import { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'What programmes does MR International offer?',
    a: 'We offer Cabin Crew Training, Commercial Pilot Licence (CPL) Ground Academy, an Industry-Integrated MBA, and a University-Approved Fashion & Styling programme.',
  },
  {
    q: 'How do I apply for admission?',
    a: 'Fill out the enquiry form on this page or call +91 80153 53223. Our admissions team will guide you through eligibility, documents, and the next batch dates.',
  },
  {
    q: 'Do you help with placements and interviews?',
    a: 'Yes. Every programme includes grooming labs, mock interviews, and placement guidance to prepare you for airline, airport, and fashion industry roles.',
  },
  {
    q: 'Is the Fashion & Styling programme university-approved?',
    a: 'Yes. The Fashion & Styling programme is a University-Approved Vocational Programme that combines studio training with portfolio and industry exposure.',
  },
  {
    q: 'Where is the campus located?',
    a: 'Our campus is at Megh Towers, 1st Floor, Maduravoyal, Chennai - 600095, Tamil Nadu. You can visit us on weekdays to meet the team and see the classrooms.',
  },
  {
    q: 'Can I visit the campus before applying?',
    a: 'Yes. Call or message us to book a campus visit. We will show you the grooming studio, ground classrooms, and training spaces, and answer your questions.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="home-faq" aria-label="Frequently asked questions">
      <div className="home-faq-container">
        <div className="home-faq-left">
          <span className="home-faq-kicker">FAQ</span>
          <h2 className="home-faq-title">
            Questions,
            <br />
            <span>answered.</span>
          </h2>
          <p className="home-faq-lead">
            Still unsure? Our team replies within one business day.
          </p>

          <div className="home-faq-card">
            <div className="home-faq-card-top">
              <span className="home-faq-avatar" aria-hidden="true">
                <img src="/logo.webp" alt="" />
              </span>
              <span className="home-faq-spark" aria-hidden="true">✦</span>
            </div>
            <h3 className="home-faq-card-title">Ask our team</h3>
            <p className="home-faq-card-text">
              Our admissions guide answers in minutes, and hands off to a counsellor when it
              matters.
            </p>
            <a
              href="https://wa.me/918015353223"
              target="_blank"
              rel="noopener noreferrer"
              className="home-faq-card-btn"
            >
              Start a chat <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>

        <div className="home-faq-right">
          <ul className="home-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <li key={item.q} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="home-faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`home-faq-panel-${idx}`}
                    id={`home-faq-btn-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span className="home-faq-q-text">{item.q}</span>
                    <span className="home-faq-toggle" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    id={`home-faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`home-faq-btn-${idx}`}
                    className={`home-faq-a-wrap ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="home-faq-a-inner">
                      <p className="home-faq-a">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

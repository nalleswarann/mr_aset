import { MotionConfig } from 'framer-motion';
import { MotionHeading } from './MotionHeading';
import './typography.css';

export function TypographyPreview() {
  return (
    <MotionConfig reducedMotion="user">
      <div style={{ maxWidth: '48rem', margin: '0 auto', padding: '2rem 1.5rem 5rem' }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '2rem',
            marginBottom: '2.5rem',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <span style={{ fontWeight: 700, fontSize: '1rem' }}>TypeSystem</span>
          <nav style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#scale">Scale</a>
            <a href="#rhythm">Rhythm</a>
            <a href="#controls">Controls</a>
          </nav>
        </header>

        <main className="type-container">
          <MotionHeading as="h1" eyebrow="Design System · v1.0">
            Clear, accessible web typography built to scale.
          </MotionHeading>
          <p className="lead">
            A minimalist type scale using Inter, accessible rem units, 65ch line lengths, and
            GPU-composited Framer Motion entrance animations.
          </p>
          <button className="btn" type="button">
            Explore Tokens
          </button>

          <MotionHeading as="h2" id="scale" eyebrow="Hierarchy">
            Section Heading (H2)
          </MotionHeading>
          <p>
            Body copy sits at a comfortable 16px (1rem) baseline with a generous 1.6 line height.
            Paragraphs automatically cap at 65 characters wide so eyes track effortlessly across
            large desktop monitors.
          </p>
          <p>
            Consecutive paragraphs receive a 1rem top gap via the adjacent sibling selector
            (<code>p + p</code>), keeping vertical rhythm consistent without stray trailing margins.
          </p>

          <MotionHeading as="h3">Sub-section Heading (H3)</MotionHeading>
          <p>
            Used for card titles, feature groups, and logical breakdowns beneath a major section
            heading.
          </p>

          <MotionHeading as="h4" id="rhythm">
            Small Heading (H4)
          </MotionHeading>
          <p>Ideal for sidebar titles, modal headers, or secondary UI clusters.</p>

          <MotionHeading as="h5">Micro Heading (H5)</MotionHeading>
          <p>Compact metadata headers that stay strictly at or above the 16px mobile floor.</p>

          <MotionHeading as="h6">Micro Heading (H6)</MotionHeading>
          <p className="lead">Lead paragraph at 18-20px with 1.5 line height and 1.5rem bottom margin.</p>

          <div className="prose">
            <MotionHeading as="h2" eyebrow="Long-form">
              Article Body (Prose)
            </MotionHeading>
            <p>
              Long-form article copy uses an 18px (1.125rem) size for comfortable reading on
              desktop while keeping the same 1.6 line height and 65ch measure.
            </p>
            <p>
              Consecutive paragraphs still receive a 1rem top gap, and the last child inside a
              container has its trailing margin removed.
            </p>
          </div>

          <MotionHeading as="h2" id="controls" eyebrow="UI Elements">
            Forms & Interactive Controls
          </MotionHeading>
          <div
            style={{
              display: 'grid',
              gap: '1.25rem',
              maxWidth: '24rem',
              padding: '1.5rem',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '0.75rem',
            }}
          >
            <div>
              <label htmlFor="email">Work email</label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                style={{ width: '100%', boxSizing: 'border-box' }}
              />
              <small className="caption" style={{ marginTop: '0.375rem' }}>
                Inputs use 16px minimum to prevent iOS Safari auto-zoom.
              </small>
            </div>
            <div>
              <button className="btn" type="button">
                Submit Request
              </button>
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
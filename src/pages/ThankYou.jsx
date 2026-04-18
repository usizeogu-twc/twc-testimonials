import { useNavigate } from 'react-router-dom'

const WEBSITE  = 'https://usi101.com'
const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

export default function ThankYou() {
  const navigate = useNavigate()

  return (
    <div className="page-wrap" style={{ background: 'var(--cream)' }}>

      {/* ── Header ── */}
      <header style={{
        padding: '16px 24px',
        background: 'var(--white)',
        borderBottom: '1px solid var(--gray-200)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <TWCLogo />
        <a href={WEBSITE} target="_blank" rel="noreferrer"
          style={{ fontSize: 13, color: 'var(--gray-500)', fontWeight: 500 }}>
          usi101.com ↗
        </a>
      </header>

      {/* ── Main ── */}
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 24px' }}>
        <div className="container fade-in" style={{ textAlign: 'center', maxWidth: 580 }}>

          <div style={{
            width: 80, height: 80,
            borderRadius: '50%',
            background: 'var(--teal-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 36,
            margin: '0 auto 28px',
          }}>
            🌿
          </div>

          <span className="badge badge--teal" style={{ marginBottom: 20 }}>
            Received with Gratitude
          </span>

          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            lineHeight: 1.2,
            marginBottom: 20,
            fontFamily: 'var(--font-heading)',
          }}>
            Thank You.<br />
            <em style={{ color: 'var(--teal-dark)' }}>Truly.</em>
          </h1>

          <p style={{
            fontSize: 17,
            color: 'var(--gray-700)',
            lineHeight: 1.85,
            maxWidth: 500,
            margin: '0 auto 16px',
          }}>
            Your words have been received. Sharing your experience takes courage
            and generosity — and it means more than you know.
          </p>

          <p style={{
            fontSize: 16,
            color: 'var(--gray-700)',
            lineHeight: 1.85,
            maxWidth: 500,
            margin: '0 auto 40px',
          }}>
            Someone, somewhere, will find their way to TWC because you took the
            time to share your story today. That ripple matters.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={WEBSITE}
              target="_blank"
              rel="noreferrer"
              className="btn btn--teal btn--lg"
            >
              Visit usi101.com
            </a>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline btn--lg"
            >
              Book a Conversation
            </a>
          </div>

          <p style={{ marginTop: 32, fontSize: 13, color: 'var(--gray-400)' }}>
            If you have any questions about how your testimonial will be used,{' '}
            <a href="mailto:support@thewellbeingc.com">email us anytime</a>.
          </p>

        </div>
      </main>

      {/* ── Services reminder ── */}
      <section style={{ background: 'var(--white)', padding: '48px 24px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 13, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 28 }}>
            Continue Your Journey with TWC
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'SpacesByTWC', icon: '🏡', href: 'https://spacesbytwc.vercel.app', color: 'var(--teal-dark)', bg: 'var(--teal-light)' },
              { label: 'MindByTWC',   icon: '🪞', href: 'https://mindbytwc.vercel.app',   color: 'var(--navy)',       bg: 'var(--navy-light)' },
              { label: 'BodyByTWC',   icon: '✦',  href: 'https://bodybytwc.vercel.app',   color: 'var(--gold-dark)', bg: 'var(--gold-light)' },
            ].map(({ label, icon, href, color, bg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '10px 20px',
                  borderRadius: 24,
                  background: bg, color,
                  fontSize: 14, fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                {icon} {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>
          © 2026 The Wellbeing Cognoscente Limited ·{' '}
          <a href={WEBSITE} target="_blank" rel="noreferrer">usi101.com</a>
          {' · '}
          <a href="mailto:support@thewellbeingc.com">support@thewellbeingc.com</a>
        </p>
      </footer>

    </div>
  )
}

function TWCLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 18, fontStyle: 'italic', color: 'var(--navy)' }}>
        The Wellbeing
      </span>
      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 10, letterSpacing: '0.1em', color: 'var(--teal-dark)', textTransform: 'uppercase', marginLeft: 6, alignSelf: 'center' }}>
        Cognoscente
      </span>
    </div>
  )
}

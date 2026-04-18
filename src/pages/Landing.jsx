import { useNavigate } from 'react-router-dom'

const WEBSITE  = 'https://usi101.com'
const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="page-wrap" style={{ background: 'var(--cream)' }}>

      {/* ── Header ── */}
      <header style={{
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--gray-200)',
        background: 'var(--white)',
      }}>
        <TWCLogo />
        <a
          href={WEBSITE}
          target="_blank"
          rel="noreferrer"
          style={{ fontSize: 13, color: 'var(--gray-500)', fontWeight: 500 }}
        >
          usi101.com ↗
        </a>
      </header>

      {/* ── Hero ── */}
      <section style={{
        flex: 1,
        background: 'var(--navy)',
        color: 'var(--white)',
        padding: '80px 24px 64px',
        textAlign: 'center',
      }}>
        <div className="container fade-in">
          <span className="badge badge--gold" style={{ marginBottom: 24 }}>
            Your Voice Matters
          </span>

          <h1 style={{
            color: 'var(--white)',
            fontSize: 'clamp(36px, 6vw, 60px)',
            marginBottom: 20,
            lineHeight: 1.15,
          }}>
            How Has TWC<br />
            <em style={{ color: 'var(--teal)' }}>Changed Your World?</em>
          </h1>

          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 17,
            lineHeight: 1.8,
            maxWidth: 520,
            margin: '0 auto 40px',
          }}>
            Your story could be exactly what someone else needs to hear.
            Whether your journey was big or small, bold or quiet — it matters.
            We would love to hear about it.
          </p>

          <button
            className="btn btn--teal btn--lg"
            onClick={() => navigate('/share')}
            style={{ marginBottom: 16 }}
          >
            Share My Experience →
          </button>

          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 12 }}>
            Confidential · Takes around 10 minutes · Used with your permission only
          </p>
        </div>
      </section>

      {/* ── Why It Matters ── */}
      <section style={{ padding: '64px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 30, marginBottom: 12 }}>Why We Are Asking</h2>
          <p style={{ fontSize: 16, color: 'var(--gray-700)', lineHeight: 1.8, maxWidth: 560, margin: '0 auto 48px' }}>
            The Wellbeing Cognoscente was built for people who felt unseen, unheard, or unsupported.
            Real testimonials from real people are how we reach those who are still searching.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
          }}>
            {[
              { icon: '🪞', title: 'Your truth inspires others', desc: 'Someone who needs TWC right now will find the courage to reach out because of your words.' },
              { icon: '🌱', title: 'It helps us grow', desc: 'Your feedback shapes how we show up for every future client — your honesty makes us better.' },
              { icon: '✦', title: 'Your story has power', desc: 'Every transformation, every breakthrough, every quiet shift deserves to be honoured and shared.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
                <h3 style={{ fontSize: 18, marginBottom: 8, fontFamily: 'var(--font-heading)' }}>{title}</h3>
                <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Strip ── */}
      <section style={{ background: 'var(--cream-dark)', padding: '48px 24px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 13, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 24 }}>
            Covering all three TWC service areas
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'SpacesByTWC', color: 'var(--teal-dark)', bg: 'var(--teal-light)', icon: '🏡' },
              { label: 'MindByTWC',   color: 'var(--navy)',      bg: 'var(--navy-light)',  icon: '🪞' },
              { label: 'BodyByTWC',   color: 'var(--gold-dark)', bg: 'var(--gold-light)',  icon: '✦' },
            ].map(({ label, color, bg, icon }) => (
              <div key={label} style={{
                padding: '10px 20px',
                borderRadius: 24,
                background: bg,
                color,
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'var(--teal)',
        color: 'var(--white)',
        padding: '56px 24px',
        textAlign: 'center',
      }}>
        <div className="container" style={{ maxWidth: 520 }}>
          <h2 style={{ color: 'var(--white)', fontSize: 28, marginBottom: 12 }}>
            Ready to share your story?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32 }}>
            It takes about 10 minutes. Your words will only ever be shared with your permission.
          </p>
          <button
            className="btn btn--lg"
            onClick={() => navigate('/share')}
            style={{ background: 'var(--white)', color: 'var(--teal-dark)', fontWeight: 600 }}
          >
            Begin My Testimonial →
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <TWCLogo center />
        <p style={{ marginTop: 16, marginBottom: 6 }}>
          <a href={WEBSITE} target="_blank" rel="noreferrer">usi101.com</a>
          {' · '}
          <a href={CALENDLY} target="_blank" rel="noreferrer">Book a Conversation</a>
          {' · '}
          <a href="mailto:support@thewellbeingc.com">support@thewellbeingc.com</a>
        </p>
        <p style={{ opacity: 0.5, fontSize: 12 }}>
          © 2026 The Wellbeing Cognoscente Limited
        </p>
      </footer>

    </div>
  )
}

/* ── TWC Logo ──────────────────────────────────────────────────── */
function TWCLogo({ center = false }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: 0,
      lineHeight: 1,
      justifyContent: center ? 'center' : undefined,
    }}>
      <span style={{
        fontFamily: 'var(--font-heading)',
        fontWeight: 700,
        fontSize: 20,
        letterSpacing: '-0.01em',
        color: 'var(--navy)',
        fontStyle: 'italic',
      }}>
        The Wellbeing
      </span>
      <span style={{
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: '0.1em',
        color: 'var(--teal-dark)',
        textTransform: 'uppercase',
        marginLeft: 6,
        alignSelf: 'center',
      }}>
        Cognoscente
      </span>
    </div>
  )
}

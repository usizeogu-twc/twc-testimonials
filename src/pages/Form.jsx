import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitTestimonial } from '../utils/api'

/* ── Data ───────────────────────────────────────────────────────── */
const CLIENT_TYPES = [
  { value: 'individual',   label: 'Individual',             icon: '👤' },
  { value: 'business',     label: 'Business Client',        icon: '🏢' },
  { value: 'collaboration',label: 'Collaboration Partner',  icon: '🤝' },
  { value: 'workshop',     label: 'Workshop Participant',   icon: '🎓' },
  { value: 'other',        label: 'Other',                  icon: '✦' },
]

const SERVICE_AREAS = [
  { value: 'spaces',   label: 'SpacesByTWC',      icon: '🏡', color: 'var(--teal-dark)',  bg: 'var(--teal-light)',  desc: 'Spaces, interiors & home organisation' },
  { value: 'mind',     label: 'MindByTWC',        icon: '🪞', color: 'var(--navy)',        bg: 'var(--navy-light)',  desc: 'Mentorship, wellbeing & life clarity' },
  { value: 'body',     label: 'BodyByTWC',        icon: '✦',  color: 'var(--gold-dark)',   bg: 'var(--gold-light)',  desc: 'Self-care, skincare & Mary Kay' },
  { value: 'multiple', label: 'More than one service', icon: '🌿', color: 'var(--sage)',   bg: 'var(--sage-light)',  desc: 'I engaged with multiple TWC services' },
]

const SPACES_SERVICES = [
  'Space Reset Audit',
  'Virtual Space Consultation',
  'Home Organisation / Decluttering Support',
  'Space Planning and Function Review',
  'Interior Styling / Soft Furnishing Guidance',
  'Property Staging Support',
  'Project Coordination / Space Management',
  'Workplace / Office Wellbeing Space Consultation',
  'Bespoke Design and Planning Support',
  'Other',
]

const MIND_SERVICES = [
  'Routine Design & Personal Strategy Session',
  'Productivity / Lifestyle Coaching',
  'Mentorship Before the Mirror',
  'The Compass Programme',
  'Writing / Thinking Support',
  'Business Clarity or Strategy Support',
  'Accountability Support',
  'Workshop / Training Session / Retreat',
  'Digital Product / Guide / Workbook / Book',
  'Other',
]

const BODY_SERVICES = [
  'Self-Care Consultation',
  'Skincare Consultation',
  'Personal Care Routine Support',
  'Product Guidance Consultation',
  'Self-Care Workshop / Session',
  'Other',
]

const SHARE_LOCATIONS = [
  { value: 'website',    label: 'TWC Website' },
  { value: 'social',     label: 'Social Media' },
  { value: 'marketing',  label: 'Marketing Materials' },
  { value: 'press',      label: 'Press / Media' },
]

const STEPS = [
  { id: 1, label: 'About You',        tag: 'Step 1 of 7' },
  { id: 2, label: 'Service Area',     tag: 'Step 2 of 7' },
  { id: 3, label: 'Services Used',    tag: 'Step 3 of 7' },
  { id: 4, label: 'Your Experience',  tag: 'Step 4 of 7' },
  { id: 5, label: 'Your Testimonial', tag: 'Step 5 of 7' },
  { id: 6, label: 'Ratings',          tag: 'Step 6 of 7' },
  { id: 7, label: 'Permissions',      tag: 'Step 7 of 7' },
]

/* ── Initial form state ─────────────────────────────────────────── */
const INITIAL = {
  firstName: '', lastName: '', displayName: '', email: '',
  clientType: '',

  serviceArea: '',

  spacesServices: [], mindServices: [], bodyServices: [],
  multipleAreas: [], multipleDescription: '',

  whatBrought: '', beforeTWC: '', mostHelpful: '', whatChanged: '',
  keyInsight: '', word1: '', word2: '', word3: '',

  fullTestimonial: '', recommendationMessage: '', whoRecommend: '',

  satisfaction: 0, recommendation: 0,
  communication: 0, professionalism: 0,
  clarity: 0, personalisation: 0, overall: 0,

  mayUse: null, shareLocations: [], mayContact: null,
  photoFileName: '',
}

/* ── Component ──────────────────────────────────────────────────── */
export default function Form() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const toggleList = (field, value) => {
    setForm(f => {
      const arr = f[field]
      return { ...f, [field]: arr.includes(value) ? arr.filter(x => x !== value) : [...arr, value] }
    })
  }

  const progress = (step / 7) * 100

  function canAdvance() {
    if (step === 1) return !!form.firstName && !!form.email && !!form.clientType
    if (step === 2) return !!form.serviceArea
    if (step === 3) {
      if (form.serviceArea === 'spaces')   return form.spacesServices.length > 0
      if (form.serviceArea === 'mind')     return form.mindServices.length > 0
      if (form.serviceArea === 'body')     return form.bodyServices.length > 0
      if (form.serviceArea === 'multiple') return form.multipleAreas.length > 0
    }
    if (step === 4) return !!form.whatBrought && !!form.mostHelpful && !!form.whatChanged
    if (step === 5) return !!form.fullTestimonial
    if (step === 6) return form.satisfaction > 0 && form.recommendation > 0 && form.overall > 0
    if (step === 7) return form.mayUse !== null
    return true
  }

  async function advance() {
    if (step < 7) {
      setStep(s => s + 1)
      window.scrollTo(0, 0)
    } else {
      setSubmitting(true)
      try {
        await submitTestimonial(form).catch(() => {})
      } finally {
        setSubmitting(false)
        navigate('/thank-you')
      }
    }
  }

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
        <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>
          Share Your Experience
        </span>
      </header>

      {/* ── Form Body ── */}
      <main style={{ flex: 1, padding: '40px 24px 80px' }}>
        <div className="container">

          {/* Progress */}
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="fade-in" key={step}>
            <p className="step-tag">{STEPS[step - 1].tag}</p>
            <h2 style={{ fontSize: 'clamp(24px,4vw,34px)', marginBottom: 8, fontFamily: 'var(--font-heading)' }}>
              {stepTitle(step)}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--gray-500)', marginBottom: 32, lineHeight: 1.6 }}>
              {stepSubtitle(step)}
            </p>

            {/* ── Steps ── */}
            {step === 1 && <StepAboutYou form={form} set={set} />}
            {step === 2 && <StepServiceArea form={form} set={set} />}
            {step === 3 && <StepServicesUsed form={form} set={set} toggleList={toggleList} />}
            {step === 4 && <StepExperience form={form} set={set} />}
            {step === 5 && <StepTestimonial form={form} set={set} />}
            {step === 6 && <StepRatings form={form} set={set} />}
            {step === 7 && <StepPermissions form={form} set={set} toggleList={toggleList} />}
          </div>

          {/* ── Navigation ── */}
          <div style={{
            display: 'flex',
            gap: 12,
            marginTop: 40,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            {step > 1 ? (
              <button
                className="btn btn--outline"
                onClick={() => { setStep(s => s - 1); window.scrollTo(0, 0) }}
              >
                ← Back
              </button>
            ) : <div />}

            <button
              className="btn btn--teal btn--lg"
              onClick={advance}
              disabled={!canAdvance() || submitting}
            >
              {submitting
                ? 'Submitting...'
                : step < 7
                  ? `Continue to Step ${step + 1} →`
                  : 'Submit My Testimonial ✦'}
            </button>
          </div>

        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>© 2026 The Wellbeing Cognoscente Limited · <a href="https://usi101.com" target="_blank" rel="noreferrer">usi101.com</a></p>
      </footer>

    </div>
  )
}

/* ── Step helpers ───────────────────────────────────────────────── */
function stepTitle(step) {
  const titles = [
    'Tell Us About You',
    'Which Service Area?',
    'Which Service Did You Use?',
    'Your Experience with TWC',
    'Your Testimonial',
    'How Would You Rate Your Experience?',
    'A Few Permissions',
  ]
  return titles[step - 1]
}

function stepSubtitle(step) {
  const subs = [
    'We would love to know a little about you before we hear your story.',
    'Which part of The Wellbeing Cognoscente did you work with?',
    'Select every service you experienced during your time with TWC.',
    'Take your time with these. There are no wrong answers — only your truth.',
    'In your own words, tell us about your journey. This is the heart of your testimonial.',
    'Your honest ratings help us improve and help others know what to expect.',
    'We will never share your words without your explicit consent.',
  ]
  return subs[step - 1]
}

/* ── Step 1: About You ──────────────────────────────────────────── */
function StepAboutYou({ form, set }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

      <div className="field-row">
        <div>
          <label className="field-label">First Name <span style={{ color: 'var(--teal)' }}>*</span></label>
          <input className="field-input" placeholder="e.g. Amara" value={form.firstName}
            onChange={e => set('firstName', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Last Name</label>
          <input className="field-input" placeholder="e.g. Okafor" value={form.lastName}
            onChange={e => set('lastName', e.target.value)} />
        </div>
      </div>

      <div>
        <label className="field-label">Display Name Preference</label>
        <span className="field-hint">How would you like to appear publicly, if we share your testimonial?</span>
        <input className="field-input" placeholder="e.g. Amara O., A. Okafor, or First Name Only" value={form.displayName}
          onChange={e => set('displayName', e.target.value)} />
      </div>

      <div>
        <label className="field-label">Email Address <span style={{ color: 'var(--teal)' }}>*</span></label>
        <span className="field-hint">Only used to follow up if you opt in. Never shared or sold.</span>
        <input className="field-input" type="email" placeholder="your@email.com" value={form.email}
          onChange={e => set('email', e.target.value)} />
      </div>

      <div>
        <label className="field-label" style={{ marginBottom: 12 }}>
          How would you describe your relationship with TWC? <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <div className="choice-grid choice-grid--2">
          {CLIENT_TYPES.map(({ value, label, icon }) => (
            <button
              key={value}
              className={`choice-card ${form.clientType === value ? 'choice-card--selected' : ''}`}
              onClick={() => set('clientType', value)}
            >
              <span className="choice-card__icon">{icon}</span>
              <span className="choice-card__label">{label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  )
}

/* ── Step 2: Service Area ───────────────────────────────────────── */
function StepServiceArea({ form, set }) {
  return (
    <div className="choice-grid" style={{ gap: 14 }}>
      {SERVICE_AREAS.map(({ value, label, icon, desc, color, bg }) => (
        <button
          key={value}
          className={`choice-card ${form.serviceArea === value ? 'choice-card--selected' : ''}`}
          onClick={() => set('serviceArea', value)}
          style={form.serviceArea === value ? { borderColor: color, background: bg } : {}}
        >
          <span className="choice-card__icon">{icon}</span>
          <div>
            <div className="choice-card__label">{label}</div>
            <div className="choice-card__sub">{desc}</div>
          </div>
        </button>
      ))}
    </div>
  )
}

/* ── Step 3: Services Used ──────────────────────────────────────── */
function StepServicesUsed({ form, set, toggleList }) {
  const area = form.serviceArea

  if (area === 'spaces') {
    return <ServiceChecklist label="SpacesByTWC" icon="🏡" color="var(--teal-dark)" bg="var(--teal-light)"
      services={SPACES_SERVICES} selected={form.spacesServices} field="spacesServices" toggleList={toggleList} />
  }

  if (area === 'mind') {
    return <ServiceChecklist label="MindByTWC" icon="🪞" color="var(--navy)" bg="var(--navy-light)"
      services={MIND_SERVICES} selected={form.mindServices} field="mindServices" toggleList={toggleList} />
  }

  if (area === 'body') {
    return <ServiceChecklist label="BodyByTWC" icon="✦" color="var(--gold-dark)" bg="var(--gold-light)"
      services={BODY_SERVICES} selected={form.bodyServices} field="bodyServices" toggleList={toggleList} />
  }

  if (area === 'multiple') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <label className="field-label" style={{ marginBottom: 12 }}>
            Which service areas did you use? <span style={{ color: 'var(--teal)' }}>*</span>
          </label>
          <div className="check-list">
            {SERVICE_AREAS.filter(a => a.value !== 'multiple').map(({ value, label, icon }) => (
              <label key={value} className={`check-item ${form.multipleAreas.includes(value) ? 'check-item--checked' : ''}`}>
                <input type="checkbox" checked={form.multipleAreas.includes(value)}
                  onChange={() => toggleList('multipleAreas', value)} />
                <span>{icon}</span>
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {form.multipleAreas.includes('spaces') && (
          <ServiceChecklist label="SpacesByTWC" icon="🏡" color="var(--teal-dark)" bg="var(--teal-light)"
            services={SPACES_SERVICES} selected={form.spacesServices} field="spacesServices" toggleList={toggleList} />
        )}

        {form.multipleAreas.includes('mind') && (
          <ServiceChecklist label="MindByTWC" icon="🪞" color="var(--navy)" bg="var(--navy-light)"
            services={MIND_SERVICES} selected={form.mindServices} field="mindServices" toggleList={toggleList} />
        )}

        {form.multipleAreas.includes('body') && (
          <ServiceChecklist label="BodyByTWC" icon="✦" color="var(--gold-dark)" bg="var(--gold-light)"
            services={BODY_SERVICES} selected={form.bodyServices} field="bodyServices" toggleList={toggleList} />
        )}

        <div>
          <label className="field-label">Anything else to add about the services you used?</label>
          <span className="field-hint">Optional — describe any additional context or services not listed above.</span>
          <textarea className="field-input" placeholder="Tell us more..." value={form.multipleDescription}
            onChange={e => set('multipleDescription', e.target.value)} style={{ minHeight: 80 }} />
        </div>
      </div>
    )
  }

  return null
}

function ServiceChecklist({ label, icon, color, bg, services, selected, field, toggleList }) {
  return (
    <div className="area-section">
      <div className="area-section__header" style={{ background: bg, color }}>
        <span>{icon}</span>
        <span>{label} Services</span>
        <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 400, color: 'var(--gray-500)' }}>
          Select all that apply
        </span>
      </div>
      <div className="area-section__body">
        <div className="check-list">
          {services.map(s => (
            <label key={s} className={`check-item ${selected.includes(s) ? 'check-item--checked' : ''}`}>
              <input type="checkbox" checked={selected.includes(s)} onChange={() => toggleList(field, s)} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Step 4: Experience ─────────────────────────────────────────── */
function StepExperience({ form, set }) {
  const questions = [
    { field: 'whatBrought',  label: 'What brought you to TWC?', hint: 'What were you looking for, or what led you to reach out?', required: true, rows: 3 },
    { field: 'beforeTWC',   label: 'What was happening before?', hint: 'Paint a picture of where you were — emotionally, practically, or professionally — before working with us.', required: false, rows: 3 },
    { field: 'mostHelpful', label: 'What was most helpful?', hint: 'Was it a particular session, approach, conversation, or moment?', required: true, rows: 3 },
    { field: 'whatChanged', label: 'What changed?', hint: 'Describe the shift — big or small — that you noticed in yourself, your space, or your life.', required: true, rows: 3 },
    { field: 'keyInsight',  label: 'Key insight or standout moment', hint: 'Was there a single phrase, realisation, or turning point that stayed with you?', required: false, rows: 2 },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {questions.map(({ field, label, hint, required, rows }) => (
        <div key={field}>
          <label className="field-label">
            {label} {required && <span style={{ color: 'var(--teal)' }}>*</span>}
          </label>
          <span className="field-hint">{hint}</span>
          <textarea
            className="field-input"
            placeholder="Write freely..."
            value={form[field]}
            onChange={e => set(field, e.target.value)}
            style={{ minHeight: rows * 40 + 20 }}
          />
        </div>
      ))}

      <div>
        <label className="field-label">Describe your TWC experience in 3 words</label>
        <span className="field-hint">Trust your gut. The first words that come to mind are often the truest.</span>
        <div className="word-row">
          {['word1', 'word2', 'word3'].map((field, i) => (
            <input
              key={field}
              className="field-input word-input"
              placeholder={['First word', 'Second word', 'Third word'][i]}
              value={form[field]}
              onChange={e => set(field, e.target.value)}
              maxLength={20}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Step 5: Testimonial ────────────────────────────────────────── */
function StepTestimonial({ form, set }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

      <div>
        <label className="field-label">
          Your full testimonial <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <span className="field-hint">
          Write in your own voice. This is the piece we may feature on our website and materials — with your permission. Be as honest, warm, and specific as feels right.
        </span>
        <textarea
          className="field-input"
          placeholder="Working with TWC changed..."
          value={form.fullTestimonial}
          onChange={e => set('fullTestimonial', e.target.value)}
          style={{ minHeight: 160 }}
        />
      </div>

      <div>
        <label className="field-label">Your recommendation message</label>
        <span className="field-hint">
          If you were introducing TWC to a friend or colleague, what would you say? Keep it short and personal.
        </span>
        <textarea
          className="field-input"
          placeholder="I would say to anyone considering TWC..."
          value={form.recommendationMessage}
          onChange={e => set('recommendationMessage', e.target.value)}
          style={{ minHeight: 100 }}
        />
      </div>

      <div>
        <label className="field-label">Who would you recommend TWC to?</label>
        <span className="field-hint">
          Describe the kind of person who would benefit most — or anyone you already have in mind.
        </span>
        <textarea
          className="field-input"
          placeholder="I would recommend TWC to anyone who..."
          value={form.whoRecommend}
          onChange={e => set('whoRecommend', e.target.value)}
          style={{ minHeight: 80 }}
        />
      </div>

    </div>
  )
}

/* ── Step 6: Ratings ────────────────────────────────────────────── */
function StepRatings({ form, set }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>

      <div>
        <label className="field-label" style={{ marginBottom: 4 }}>
          Overall satisfaction <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <span className="field-hint">1 = not satisfied · 5 = completely satisfied</span>
        <StarRating value={form.satisfaction} onChange={v => set('satisfaction', v)} />
      </div>

      <div className="section-divider" />

      <div>
        <label className="field-label" style={{ marginBottom: 4 }}>
          How likely are you to recommend TWC to someone you care about? <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <span className="field-hint">0 = not at all likely · 10 = absolutely certain</span>
        <NPSRating value={form.recommendation} onChange={v => set('recommendation', v)} />
      </div>

      <div className="section-divider" />

      <div>
        <label className="field-label" style={{ marginBottom: 20 }}>
          Rate us on the following <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <div className="rating-table">
          {[
            { field: 'communication',   label: 'Communication' },
            { field: 'professionalism', label: 'Professionalism' },
            { field: 'clarity',         label: 'Clarity of guidance' },
            { field: 'personalisation', label: 'Personalisation' },
            { field: 'overall',         label: 'Overall experience' },
          ].map(({ field, label }) => (
            <div key={field} className="rating-row">
              <span className="rating-row__label">{label}</span>
              <StarRating value={form[field]} onChange={v => set(field, v)} size="sm" />
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

/* ── Step 7: Permissions ────────────────────────────────────────── */
function StepPermissions({ form, set, toggleList }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

      <div>
        <label className="field-label" style={{ marginBottom: 8 }}>
          May we use your testimonial? <span style={{ color: 'var(--teal)' }}>*</span>
        </label>
        <span className="field-hint">Your words will always be credited using your display name preference.</span>
        <div className="toggle-row">
          <button
            className={`toggle-btn ${form.mayUse === true ? 'toggle-btn--yes' : ''}`}
            onClick={() => set('mayUse', true)}
          >
            ✓ Yes, you may use it
          </button>
          <button
            className={`toggle-btn ${form.mayUse === false ? 'toggle-btn--no' : ''}`}
            onClick={() => set('mayUse', false)}
          >
            ✗ No, keep it private
          </button>
        </div>
      </div>

      {form.mayUse === true && (
        <div>
          <label className="field-label" style={{ marginBottom: 10 }}>
            Where may we share it?
          </label>
          <span className="field-hint">Select all that you are comfortable with.</span>
          <div className="check-list">
            {SHARE_LOCATIONS.map(({ value, label }) => (
              <label key={value} className={`check-item ${form.shareLocations.includes(value) ? 'check-item--checked' : ''}`}>
                <input type="checkbox" checked={form.shareLocations.includes(value)}
                  onChange={() => toggleList('shareLocations', value)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="field-label" style={{ marginBottom: 8 }}>
          May we contact you to develop your story into a case study?
        </label>
        <span className="field-hint">A case study is a longer, more detailed feature. We would collaborate with you on the wording and would never publish without your final approval.</span>
        <div className="toggle-row">
          <button
            className={`toggle-btn ${form.mayContact === true ? 'toggle-btn--yes' : ''}`}
            onClick={() => set('mayContact', true)}
          >
            ✓ Yes, open to it
          </button>
          <button
            className={`toggle-btn ${form.mayContact === false ? 'toggle-btn--no' : ''}`}
            onClick={() => set('mayContact', false)}
          >
            ✗ No, not right now
          </button>
        </div>
      </div>

      <div>
        <label className="field-label" style={{ marginBottom: 8 }}>
          Photo or video testimonial (optional)
        </label>
        <span className="field-hint">
          You are welcome to attach a photo or short video. Accepted: JPG, PNG, MP4, MOV (max 50MB).
          If you prefer, you can email it to <a href="mailto:support@thewellbeingc.com">support@thewellbeingc.com</a>.
        </span>
        <div className="file-drop" style={{ position: 'relative' }}>
          <input
            type="file"
            accept="image/*,video/*"
            onChange={e => set('photoFileName', e.target.files[0]?.name || '')}
          />
          <div style={{ pointerEvents: 'none' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📎</div>
            {form.photoFileName
              ? <p style={{ fontSize: 14, color: 'var(--teal-dark)', fontWeight: 600 }}>✓ {form.photoFileName}</p>
              : <>
                  <p style={{ fontSize: 15, color: 'var(--gray-700)', fontWeight: 500 }}>Click to attach a file</p>
                  <p style={{ fontSize: 13, color: 'var(--gray-400)', marginTop: 4 }}>or drag and drop here</p>
                </>
            }
          </div>
        </div>
        <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 8 }}>
          Note: File attachments are logged but not stored via this form. We will follow up by email to receive your file securely.
        </p>
      </div>

    </div>
  )
}

/* ── Star Rating component ──────────────────────────────────────── */
function StarRating({ value, onChange, size = 'md' }) {
  const [hovered, setHovered] = useState(0)
  const sz = size === 'sm' ? '22px' : '30px'
  return (
    <div className="star-row">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          className={`star ${n <= (hovered || value) ? 'star--filled' : ''}`}
          style={{ fontSize: sz, width: sz, height: sz }}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          type="button"
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
      {value > 0 && (
        <span style={{ fontSize: 13, color: 'var(--gray-500)', marginLeft: 8, alignSelf: 'center' }}>
          {['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'][value]}
        </span>
      )}
    </div>
  )
}

/* ── NPS Rating component ───────────────────────────────────────── */
function NPSRating({ value, onChange }) {
  return (
    <div>
      <div className="nps-row">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
          <button
            key={n}
            className={`nps-btn ${value === n ? 'nps-btn--selected' : ''}`}
            onClick={() => onChange(n)}
            type="button"
          >
            {n}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
        <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>Not likely</span>
        <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>Absolutely certain</span>
      </div>
    </div>
  )
}

/* ── Logo ───────────────────────────────────────────────────────── */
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

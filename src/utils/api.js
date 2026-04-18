export async function submitTestimonial(form) {
  const res = await fetch('/api/submit-testimonial', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  if (!res.ok) throw new Error('Submission failed')
  return res.json()
}

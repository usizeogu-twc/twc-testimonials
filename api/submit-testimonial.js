export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL_TESTIMONIALS
  if (!scriptUrl) return res.status(500).json({ error: 'Script URL not configured' })

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, type: 'testimonial' }),
    })

    const text = await response.text()
    let data
    try { data = JSON.parse(text) } catch { data = { raw: text } }

    return res.status(200).json(data)
  } catch (err) {
    console.error('submit-testimonial error:', err)
    return res.status(500).json({ error: err.message })
  }
}

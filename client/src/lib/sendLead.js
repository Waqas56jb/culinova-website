async function fileToAttachment(file) {
  if (!file || !file.size) return null
  const maxBytes = 3.5 * 1024 * 1024
  if (file.size > maxBytes) {
    throw new Error('File is too large (max 3.5MB).')
  }
  const buffer = await file.arrayBuffer()
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return {
    filename: file.name,
    content: btoa(binary),
    encoding: 'base64',
    contentType: file.type || undefined,
  }
}

const API_BASE = (
  import.meta.env.VITE_API_URL || 'https://culinova-website-server.vercel.app'
).replace(/\/$/, '')

export async function sendLead(payload) {
  const res = await fetch(`${API_BASE}/api/send-mail`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  let data = {}
  try {
    data = await res.json()
  } catch {
    data = {}
  }

  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Failed to send. Please try again.')
  }

  return data
}

export { fileToAttachment }

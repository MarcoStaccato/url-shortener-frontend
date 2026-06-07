import { useState } from 'react'

export function useUrlShortener() {
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function shorten(url: string) {
    setError('')
    setShortUrl('')
    setLoading(true)
    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      if (!res.ok) throw new Error('Oops! an error occured, please try again in a minute')
      const data = await res.json()
      setShortUrl(data.short_url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return { shorten, shortUrl, loading, error }
}

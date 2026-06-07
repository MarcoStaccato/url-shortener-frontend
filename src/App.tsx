import { useState, type FormEvent } from 'react'
import './App.css'
import { useUrlShortener } from './useUrlShortener'

function App() {
  const [url, setUrl] = useState('')
  const { shorten, shortUrl, loading, error } = useUrlShortener()

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    await shorten(url)
  }

  return (
    <section id="center">
      <h1>Shorty</h1>
      <p>Paste a long URL and get a short one.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="url-input">URL to shorten</label>
        <input
          id="url-input"
          type="url"
          autoComplete="off"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Shortening…' : 'Shorten'}
        </button>
      </form>
      {shortUrl && (
        <p className="result">
          Short URL:{' '}
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </p>
      )}
      {error && <p className="error">{error}</p>}
    </section>
  )
}

export default App

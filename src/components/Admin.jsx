import { useEffect, useState } from 'react'

// This only hides the early preview. The site is static, so anyone who reads
// its code can get past it. Do not put private information behind it.
const SALT = 'af6e0bca51aeaa8d3f6d4cc9ede1088b'
const HASH = 'a88a9d389e58d6bc41350c6c6eb7fc17613f3abe92ed3b219a6bc24fad06f238'
const ROUNDS = 600000
const KEY = 'profhacks-admin'

export function isAdmin() {
  try {
    return window.sessionStorage.getItem(KEY) === 'yes'
  } catch {
    return false
  }
}

function remember() {
  try {
    window.sessionStorage.setItem(KEY, 'yes')
  } catch {
    // Storage is blocked: access lasts until the page reloads.
  }
}

async function matches(password) {
  const salt = Uint8Array.from(SALT.match(/../g), (pair) => parseInt(pair, 16))
  const key = await window.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await window.crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS }, key, 256)
  const hex = Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('')
  return hex === HASH
}

function Admin({ onDone }) {
  const [password, setPassword] = useState('')
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (checking) return
    setChecking(true)
    setError('')
    try {
      if (await matches(password)) {
        remember()
        onDone()
        return
      }
      setError('Wrong password.')
      setPassword('')
    } catch {
      setError('Could not check the password in this browser.')
    }
    setChecking(false)
  }

  return (
    <div className="cover">
      <form className="cover-sheet admin-form" onSubmit={submit}>
        <h1>Admin</h1>
        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-describedby="admin-error"
          required
          autoFocus
        />
        <p id="admin-error" className="admin-error" role="alert">{error}</p>
        <div className="admin-actions">
          <button className="btn cover-enter" type="submit">{checking ? 'Checking' : 'Enter →'}</button>
          <a className="admin-back" href="#home">← Back</a>
        </div>
      </form>
    </div>
  )
}

export default Admin

import { useRef, useState } from 'react'
import './App.css'

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 3.5 23.8 16.2 36.5 20l-12.7 3.8L20 36.5l-3.8-12.7L3.5 20l12.7-3.8L20 3.5Z"
        fill="currentColor"
      />
      <circle cx="20" cy="20" r="3.2" fill="var(--brand-core)" />
    </svg>
  )
}

function ThemeIcon({ theme }) {
  return theme === 'night' ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="m15.4 4.8.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6.6-1.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2A10.7 10.7 0 0 1 12 5c5.2 0 8.6 5 9.5 6.5a1 1 0 0 1 0 1c-.4.7-1.3 1.9-2.6 3.1M6.2 6.2c-1.9 1.3-3.1 3.3-3.7 4.8a1 1 0 0 0 0 1C3.4 13.5 6.8 19 12 19c.9 0 1.8-.2 2.6-.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5S2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function SkyBackdrop() {
  return (
    <div className="sky-scene" aria-hidden="true">
      <div className="sky-layer sky-day" />
      <div className="sky-layer sky-night" />

      <div className="sky-stars">
        <span className="sky-star s1" />
        <span className="sky-star s2" />
        <span className="sky-star s3" />
        <span className="sky-star s4" />
        <span className="sky-star s5" />
        <span className="sky-star s6" />
        <span className="sky-star s7" />
        <span className="sky-star s8" />
        <span className="sky-star s9" />
        <span className="sky-star s10" />
      </div>

      <div className="celestial-body sun-body">
        <div className="sun-halo" />
        <div className="sun-sphere" />
      </div>

      <div className="celestial-body moon-body">
        <div className="moon-halo" />
        <div className="moon-sphere">
          <span className="m-crater mc1" />
          <span className="m-crater mc2" />
          <span className="m-crater mc3" />
        </div>
      </div>

      <div className="cloud cloud-one" />
      <div className="cloud cloud-two" />
      <div className="cloud cloud-three" />

      <div className="horizon-glow" />
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState('night')
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const shellRef = useRef(null)
  const cardRef = useRef(null)

  function handlePointerMove(event) {
    if (!shellRef.current) return
    const x = (event.clientX / window.innerWidth - 0.5) * 2
    const y = (event.clientY / window.innerHeight - 0.5) * 2
    shellRef.current.style.setProperty('--px', x.toFixed(3))
    shellRef.current.style.setProperty('--py', y.toFixed(3))
  }

  function handleCardMove(event) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const mx = ((event.clientX - rect.left) / rect.width) * 100
    const my = ((event.clientY - rect.top) / rect.height) * 100
    const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -5
    const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 5
    card.style.setProperty('--mx', `${mx.toFixed(1)}%`)
    card.style.setProperty('--my', `${my.toFixed(1)}%`)
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  }

  function handleCardLeave() {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('Your sign-in form is ready to connect to an account.')
  }

  return (
    <main
      ref={shellRef}
      className="app-shell"
      data-theme={theme}
      onPointerMove={handlePointerMove}
    >
      <SkyBackdrop />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Luma home">
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>luma</span>
        </a>
        <div className="topbar-actions">
          <span className="secure-note">
            <span className="secure-dot" />
            A little more you, every day
          </span>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'night' ? 'day' : 'night')}
            aria-label={`Switch to ${theme === 'night' ? 'day' : 'night'} theme`}
            title={`Switch to ${theme === 'night' ? 'day' : 'night'} theme`}
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </header>

      <div className="content-grid" id="home">
        <section className="welcome-panel" aria-hidden="true">
          <div className="orbit-scene" aria-hidden="true">
            <div className="scene-glow" />
            <div className="star star-one" />
            <div className="star star-two" />
            <div className="star star-three" />
            <div className="star star-four" />
            <div className="orbit orbit-back" />
            <div className="orbit orbit-middle" />
            <div className="orbit orbit-front" />
            <div className="planet">
              <div className="planet-shine" />
              <div className="planet-crater crater-one" />
              <div className="planet-crater crater-two" />
              <div className="planet-crater crater-three" />
            </div>
            <div className="satellite"><span /></div>
            <div className="scene-caption">
              <span className="caption-line" />
              <span>Find your own kind of light</span>
            </div>
          </div>

        </section>

        <section className="login-panel" aria-labelledby="login-title">
          <div
            ref={cardRef}
            className="login-card"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
          >
            <div className="card-heading">
              <div className="mobile-mark"><BrandMark /></div>
              <p className="card-eyebrow">YOUR SPACE IS RIGHT HERE</p>
              <h2 id="login-title">Sign in</h2>
              <p className="card-description">Good to have you back.</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m5 7 7 5.5L19 7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="password-label">
                <label htmlFor="password">Password</label>
                <a href="#forgot-password" onClick={(event) => event.preventDefault()}>Forgot password?</a>
              </div>
              <div className="input-wrap">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
                </svg>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              <label className="remember-option">
                <input type="checkbox" name="remember" />
                <span className="custom-checkbox" />
                <span>Keep me signed in</span>
              </label>

              <button className="submit-button" type="submit">
                <span>Sign in to Luma</span>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
                </svg>
              </button>
              <p className="form-notice" aria-live="polite">{notice}</p>
            </form>

            <div className="divider"><span>OR CONTINUE WITH</span></div>
            <div className="social-buttons">
              <button type="button" className="social-button" onClick={() => setNotice('Google sign-in can be connected here.')}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path fill="#4285F4" d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.39a4.6 4.6 0 0 1-2 3.02v2.47h3.24c1.9-1.75 2.97-4.33 2.97-7.28Z" />
                  <path fill="#34A853" d="M10 20c2.7 0 4.97-.9 6.63-2.49l-3.24-2.47c-.9.6-2.05.96-3.39.96-2.6 0-4.8-1.75-5.59-4.1H1.06v2.55A10 10 0 0 0 10 20Z" />
                  <path fill="#FBBC05" d="M4.41 11.9a6 6 0 0 1 0-3.8V5.55H1.06a10 10 0 0 0 0 8.9l3.35-2.55Z" />
                  <path fill="#EA4335" d="M10 3.97c1.47 0 2.8.5 3.84 1.52l2.88-2.88C14.96.99 12.7 0 10 0a10 10 0 0 0-8.94 5.55L4.41 8.1C5.2 5.72 7.4 3.97 10 3.97Z" />
                </svg>
                Google
              </button>
              <button type="button" className="social-button" onClick={() => setNotice('Apple sign-in can be connected here.')}>
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M14.7 10.6c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.5.6 1.7-.9 2.3-1.9c.7-1 1-1.9 1-2-.1 0-1.8-.7-1.8-3.4ZM12.8 4.7c.5-.6.9-1.4.8-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.3-.7 2.1.7.1 1.5-.4 1.9-1Z" />
                </svg>
                Apple
              </button>
            </div>

            <p className="signup-prompt">New around here? <a href="#create-account" onClick={(event) => event.preventDefault()}>Create an account</a></p>
          </div>
          <p className="privacy-note">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 1.5 13 3.4v4.1c0 3.1-2.1 5.6-5 7-2.9-1.4-5-3.9-5-7V3.4l5-1.9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.2" />
              <path d="m5.8 7.8 1.5 1.5 3-3.1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
            </svg>
            Your space stays yours. Always.
          </p>
        </section>
      </div>

      <footer className="page-footer">
        <span>© 2026 Luma Space</span>
        <div><a href="#privacy" onClick={(event) => event.preventDefault()}>Privacy</a><a href="#terms" onClick={(event) => event.preventDefault()}>Terms</a></div>
      </footer>
    </main>
  )
}

export default App

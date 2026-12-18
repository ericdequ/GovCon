/**
 * CookieConsent: opt-in banner that gates Google Analytics 4.
 *
 * - Nothing that sets cookies loads until the visitor clicks Accept.
 * - Reject is as easy as Accept (one click, same size).
 * - Global Privacy Control (navigator.globalPrivacyControl) counts as Reject and
 *   no banner is shown.
 * - The choice is stored in localStorage for 12 months, then asked again.
 * - Visitors can change their mind via openCookieSettings() (footer link);
 *   withdrawing stops GA and deletes its _ga cookies.
 * - No dependencies, renders nothing on the server, ~2 KB gzipped.
 */
import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'cookie-consent'
const VERSION = 1
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000
const OPEN_EVENT = 'cookie-consent:open'

/** Re-open the banner (wire to a "Cookie settings" link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved?.v === VERSION && Date.now() - saved.ts < MAX_AGE_MS) return saved.analytics
  } catch {
    // Storage blocked or corrupt: treat as no choice yet.
  }
  return null
}

function saveChoice(analytics) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: VERSION, analytics, ts: Date.now() }))
  } catch {
    // Private mode with storage disabled: the choice holds for this page view only.
  }
}

function loadGoogleAnalytics(id) {
  window[`ga-disable-${id}`] = false
  if (window.__gaLoaded) return
  window.__gaLoaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

export function stopGoogleAnalytics(id) {
  window[`ga-disable-${id}`] = true
  // Remove _ga / _ga_<id> on this host and every parent domain GA may have used.
  const parts = location.hostname.split('.')
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid' || n === '_gat')
  for (const name of names) {
    for (let i = 0; i < parts.length; i++) {
      const domain = parts.slice(i).join('.')
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
    }
    document.cookie = `${name}=; Max-Age=0; path=/`
  }
}

/**
 * @param {object} props
 * @param {string} [props.gaId] GA4 measurement id; loaded only after Accept.
 * @param {(granted: boolean) => void} [props.onChange] Extra hook for other tools.
 * @param {string} [props.siteName] Used in the message.
 * @param {string} [props.accent] Accept button color.
 * @param {boolean} [props.settingsButton] Show a small floating button to reopen the
 *   banner after a choice. Use it on sites with no footer for a "Cookie settings" link.
 */
export default function CookieConsent({
  gaId,
  onChange,
  siteName = 'This site',
  accent = '#6366f1',
  settingsButton = false,
}) {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const [ready, setReady] = useState(false)

  const apply = useCallback(
    (granted) => {
      if (gaId) (granted ? loadGoogleAnalytics : stopGoogleAnalytics)(gaId)
      onChange?.(granted)
    },
    [gaId, onChange]
  )

  useEffect(() => {
    if (navigator.globalPrivacyControl) {
      apply(false) // GPC is a standing "no": stay silent, show nothing.
      return
    }
    setReady(true)
    const saved = readChoice()
    if (saved === null) setOpen(true)
    else apply(saved)

    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [apply])

  const choose = (granted) => {
    saveChoice(granted)
    apply(granted)
    setOpen(false)
    setDetails(false)
  }

  if (!ready) return null
  if (!open) {
    if (!settingsButton) return null
    return (
      <button
        type="button"
        className="cc-fab"
        aria-label="Cookie settings"
        title="Cookie settings"
        onClick={() => setOpen(true)}
        style={{ '--cc-accent': accent }}
      >
        <style>{CSS}</style>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Zm-3.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-6 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
        </svg>
      </button>
    )
  }

  return (
    <section
      className="cc-root"
      role="region"
      aria-label="Cookie consent"
      style={{ '--cc-accent': accent }}
    >
      <style>{CSS}</style>
      <p className="cc-text">
        {siteName} uses cookies for anonymous analytics so we can see which pages help people.
        Nothing loads unless you allow it.{' '}
        <button
          type="button"
          className="cc-link"
          aria-expanded={details}
          onClick={() => setDetails((d) => !d)}
        >
          {details ? 'Less' : 'Details'}
        </button>
      </p>
      {details && (
        <ul className="cc-details">
          <li>
            <b>Essential</b> (always on): remembers this choice in your browser. No cookie.
          </li>
          <li>
            <b>Analytics</b> (optional): Google Analytics sets <code>_ga</code> cookies to count
            visits and page views, kept up to 13 months. GA4 does not store IP addresses. No ads, no
            selling of data.
          </li>
        </ul>
      )}
      <div className="cc-actions">
        <button type="button" className="cc-btn cc-btn-secondary" onClick={() => choose(false)}>
          Reject
        </button>
        <button type="button" className="cc-btn cc-btn-primary" onClick={() => choose(true)}>
          Accept
        </button>
      </div>
    </section>
  )
}

/** Small button that reopens the banner; drop it into a footer. */
export function CookieSettingsLink({ className = '', children = 'Cookie settings' }) {
  return (
    <button type="button" className={className} onClick={openCookieSettings}>
      {children}
    </button>
  )
}

const CSS = `
.cc-root{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:440px;
  padding:16px 18px;border-radius:16px;font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  color:#111827;background:rgba(255,255,255,.92);border:1px solid rgba(17,24,39,.08);
  box-shadow:0 10px 40px rgba(0,0,0,.18);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  animation:cc-in .28s cubic-bezier(.2,.8,.2,1)}
.dark .cc-root,[data-theme=dark] .cc-root{color:#f3f4f6;background:rgba(17,24,39,.9);border-color:rgba(255,255,255,.1)}
@media (prefers-color-scheme:dark){:root:not(.light) .cc-root{color:#f3f4f6;background:rgba(17,24,39,.9);border-color:rgba(255,255,255,.1)}}
.cc-text{margin:0}
.cc-details{margin:10px 0 0;padding-left:18px;font-size:13px;opacity:.85}
.cc-details li{margin:4px 0}
.cc-details code{font-size:12px}
.cc-link{all:unset;cursor:pointer;text-decoration:underline;text-underline-offset:2px;font-weight:500}
.cc-actions{display:flex;gap:8px;margin-top:14px}
.cc-btn{flex:1;cursor:pointer;border-radius:10px;padding:9px 14px;font-family:inherit;font-weight:600;font-size:14px;line-height:1;
  border:1px solid transparent;transition:transform .12s,filter .12s}
.cc-btn:hover{filter:brightness(1.08)}
.cc-btn:active{transform:scale(.98)}
.cc-btn:focus-visible,.cc-link:focus-visible{outline:2px solid var(--cc-accent);outline-offset:2px}
.cc-btn-primary{background:var(--cc-accent);color:#fff}
.cc-btn-secondary{background:transparent;color:inherit;border-color:currentColor}
.cc-fab{position:fixed;z-index:2147483000;left:12px;bottom:12px;width:36px;height:36px;border-radius:50%;
  display:grid;place-items:center;cursor:pointer;border:1px solid rgba(17,24,39,.1);color:#374151;
  background:rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.15);opacity:.55;transition:opacity .15s}
.cc-fab:hover,.cc-fab:focus-visible{opacity:1;outline:2px solid var(--cc-accent);outline-offset:2px}
@media (max-width:520px){.cc-root{left:8px;right:8px;bottom:8px;max-width:none}}
@media (prefers-reduced-motion:reduce){.cc-root{animation:none}}
@keyframes cc-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
`

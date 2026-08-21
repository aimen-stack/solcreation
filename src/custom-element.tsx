import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import './index.css'

// The site's own images/logos are referenced in components as root-relative
// paths like "/hero/logo.png" - correct when running on solcreation-zcie
// .vercel.app itself, but broken once this bundle is embedded inside a Wix
// page (those paths would resolve against Wix's domain instead). This
// constant must match wherever this bundle is actually deployed.
const ASSET_BASE = 'https://solcreation-zcie.vercel.app'

// Rewrites every root-relative image src under `root` to an absolute URL
// pointing back at ASSET_BASE, so images load correctly regardless of what
// page/domain this custom element is embedded into.
function fixAssetUrls(root: Element) {
  root.querySelectorAll('img[src^="/"]').forEach((img) => {
    const src = img.getAttribute('src')
    if (src) img.setAttribute('src', ASSET_BASE + src)
  })
}

// Wraps the whole app as a single custom element (Web Component) so it can
// be dropped directly onto a Wix page via Add Elements -> Embed -> Custom
// Element, instead of being boxed inside an iframe.
//
// Uses MemoryRouter (not BrowserRouter) so the app's internal "/" and
// "/about" routes stay isolated from the real browser address bar - it
// won't fight with Wix's own page URLs since this is all one Wix page.
class SolCreationsElement extends HTMLElement {
  private root: Root | null = null
  private observer: MutationObserver | null = null

  connectedCallback() {
    // Light DOM (no shadow root) so the global Tailwind stylesheet loaded
    // by this bundle actually applies to the rendered markup. If you need
    // style isolation from the rest of the Wix page instead, switch to
    // `this.attachShadow({ mode: 'open' })` and inject index.css into it.
    this.root = createRoot(this)
    this.root.render(
      <StrictMode>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </StrictMode>,
    )

    // Run once after initial render, then keep watching - React re-renders
    // (route changes, data updates) can introduce new <img> tags with the
    // same broken relative paths, so this has to stay live, not one-shot.
    fixAssetUrls(this)
    this.observer = new MutationObserver(() => fixAssetUrls(this))
    this.observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] })
  }

  disconnectedCallback() {
    this.observer?.disconnect()
    this.observer = null
    this.root?.unmount()
    this.root = null
  }
}

customElements.define('solcreations-site', SolCreationsElement)
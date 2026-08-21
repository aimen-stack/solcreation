import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import './index.css'

// Wraps the whole app as a single custom element (Web Component) so it can
// be dropped directly onto a Wix page via Add Elements -> Embed -> Custom
// Element, instead of being boxed inside an iframe.
//
// Uses MemoryRouter (not BrowserRouter) so the app's internal "/" and
// "/about" routes stay isolated from the real browser address bar - it
// won't fight with Wix's own page URLs since this is all one Wix page.
class SolCreationsElement extends HTMLElement {
  private root: Root | null = null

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
  }

  disconnectedCallback() {
    this.root?.unmount()
    this.root = null
  }
}

customElements.define('solcreations-site', SolCreationsElement)
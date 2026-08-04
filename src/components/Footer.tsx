const quickLinks = ['Practices', 'Employer Plans', 'Industries', 'Testimonials', 'Insights', 'Contact']

const socialLinks = [
  { name: 'LinkedIn', icon: '/footer/linkedin.svg' },
  { name: 'Twitter', icon: '/footer/twitter.svg' },
  { name: 'Facebook', icon: '/footer/facebook.svg' },
  { name: 'Instagram', icon: '/footer/instagram.svg' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0b1719] px-6 pt-12 pb-8 md:px-20 md:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="border-t border-white/10" />

        <div className="flex flex-col gap-12 py-8 md:flex-row md:justify-between md:gap-16">
          <div className="flex flex-col items-start gap-4 md:w-[360px]">
            <img src="/hero/logo.png" alt="Sol Creations" className="h-[52px] w-auto" />
            <p className="max-w-xs text-sm leading-[1.5] text-[#9db6b3]">
              Strategy. Execution. Results.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="flex size-6 items-center justify-center rounded-full transition-colors hover:bg-white/10"
                >
                  <img src={social.icon} alt="" className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:w-[360px]">
            <p className="text-xs font-bold tracking-[0.24px] text-white uppercase">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-[#9db6b3]">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:w-[360px]">
            <p className="text-xs font-bold tracking-[0.24px] text-white uppercase">
              Get in Touch
            </p>
            <div className="flex flex-col gap-2 text-sm text-[#9db6b3]">
              <p>Sol Creations, LLC</p>
              <a href="tel:+15551234567" className="transition-colors hover:text-white">
                +1 (555) 123-4567
              </a>
              <a
                href="mailto:hello@solcreations.com"
                className="transition-colors hover:text-white"
              >
                hello@solcreations.com
              </a>
              <a href="https://solcreations.com" className="transition-colors hover:text-white">
                solcreations.com
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-col items-center justify-between gap-2 text-[13px] text-[#9db6b3] sm:flex-row">
            <p>© 2026 Sol Creations, LLC · All rights reserved</p>
            <p>Strategy · Innovation · Execution</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

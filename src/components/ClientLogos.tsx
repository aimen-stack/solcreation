import './ClientLogos.css'

type Organization = {
  name: string
  src: string
}

const organizations: Organization[] = [
  { name: 'Mercy Health', src: '/logos/mercy-health.png' },
  { name: 'Blue Shield of California', src: '/logos/blue-shield.png' },
  { name: 'Anthem', src: '/logos/anthem.svg' },
  { name: 'UnitedHealth Group', src: '/logos/unitedhealth.svg' },
  { name: 'Kaiser Permanente', src: '/logos/kaiser-permanente.svg' },
  { name: 'Aetna', src: '/logos/aetna.svg' },
  { name: 'Cigna', src: '/logos/cigna.png' },
  { name: 'HCA Healthcare', src: '/logos/hca-healthcare.png' },
]

export default function ClientLogos() {
  return (
    <section className="border-y border-[#ebf2f1] bg-white px-6 py-10 md:px-20 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8">
        <div className="flex w-full max-w-sm items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#dbe6e5]" />
          <p className="shrink-0 text-center text-[11px] font-bold tracking-[2.64px] text-[#727a79] uppercase">
            Trusted by leading organizations
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#dbe6e5]" />
        </div>

        <div className="client-logos-mask relative w-full overflow-hidden">
          <div className="client-logos-track flex w-max items-center gap-16 py-2">
            {[...organizations, ...organizations].map((org, i) => (
              <div
                key={`${org.name}-${i}`}
                className="flex h-6 shrink-0 items-center transition-transform duration-300 ease-out hover:scale-[1.15]"
              >
                {/* brightness(0) flattens the source colors to black, then
                    invert(55%) lifts pure black to a neutral ~#8c8c8c -
                    matching #8A8D8D's near-equal RGB channels - so every
                    logo (regardless of its own brand colors) reads as the
                    same flat gray at rest, same as the Figma text spec. */}
                <img
                  src={org.src}
                  alt={org.name}
                  className="h-full w-auto object-contain transition duration-300 [filter:brightness(0)_invert(55%)] hover:[filter:none]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import './ClientLogos.css'

const organizations = [
  'Mercy Health',
  'Blue Shield',
  'Anthem',
  'UnitedHealth',
  'Kaiser Permanente',
  'Aetna',
  'Cigna',
  'HCA Healthcare',
]

export default function ClientLogos() {
  return (
    <section className="border-y border-[#ebf2f1] bg-white px-6 py-10 md:px-20 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8">
        <p className="text-center text-[11px] font-bold tracking-[2.64px] text-[#727a79] uppercase">
          Trusted by leading organizations
        </p>

        <div className="client-logos-mask relative w-full overflow-hidden">
          <div className="client-logos-track flex w-max items-center gap-16">
            {[...organizations, ...organizations].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex h-[60px] w-[140px] shrink-0 items-center justify-center text-center text-2xl font-bold whitespace-nowrap text-[#8a8d8d]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import Reveal from '../components/Reveal'

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <Reveal>
        <h1 className="text-4xl font-semibold tracking-tight">About</h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 text-lg text-ink/60">
          Second page, so the route transition in{' '}
          <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm">Layout.tsx</code>{' '}
          has something to animate between. Replace this with your real content.
        </p>
      </Reveal>
    </section>
  )
}

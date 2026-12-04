import { Linkedin, Github, Mail } from 'lucide-react'

const email = 'libinguo89@gmail.com'

const SOCIALS: { href: string; label: string; icon: React.ReactNode }[] = [
  { href: 'https://www.linkedin.com/in/libinguo/', label: 'LinkedIn', icon: <Linkedin strokeWidth={1.6} size={20} /> },
  { href: 'https://github.com/Alicelibinguo5', label: 'GitHub', icon: <Github strokeWidth={1.6} size={20} /> },
  {
    href: 'https://substack.com/@aliceguo/posts',
    label: 'Substack',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 4.5h18v2.8H3V4.5zM3 9.7h18v2.8H3V9.7zM3 14.9h18v4.6l-9 0-9-4.6z" />
      </svg>
    ),
  },
  {
    href: 'https://medium.com/@glbviolin',
    label: 'Medium',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 12c0 3.6-2.7 6.5-6 6.5S1.5 15.6 1.5 12 4.2 5.5 7.5 5.5s6 2.9 6 6.5zm6.7 0c0 3.4-1.3 6.1-3 6.1s-3-2.7-3-6.1 1.3-6.1 3-6.1 3 2.7 3 6.1zm2.3 0c0 3-0.5 5.5-1 5.5s-1-2.5-1-5.5.5-5.5 1-5.5 1 2.5 1 5.5z" />
      </svg>
    ),
  },
]

// One centered block: label, big heading, one line, the email as a pill, then socials.
export default function Contact() {
  return (
    <section className="min-h-[55vh] flex flex-col items-center justify-center text-center animate-fade-up">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl font-bold text-cobalt tracking-[-0.05em] leading-none">
        Let&apos;s <span className="text-rust">connect</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-cobalt/80 leading-relaxed">
        Full-time roles, consulting, or collaboration on data and AI systems. Email me directly, or find me on your
        platform of choice.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-10 inline-flex items-center gap-3 h-14 px-8 rounded-full bg-rust text-ink text-base font-semibold hover:bg-rust-deep transition-colors duration-300"
      >
        <Mail strokeWidth={1.8} size={20} />
        {email}
      </a>
      <ul className="mt-10 flex items-center gap-4">
        {SOCIALS.map(({ href, label, icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/30 text-cream hover:border-rust hover:text-rust transition-colors duration-300"
            >
              {icon}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

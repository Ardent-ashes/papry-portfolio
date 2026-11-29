'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const socials = [
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/Ardent-ashes' },
  { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/papry-rahman/' },
  // { icon: '⌨️', label: 'Codeforces', href: 'https://codeforces.com/profile/yourusername' },  // 🔁 add your username, then uncomment
]

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ padding: '5.5rem 5rem', background: 'var(--blush-light)', textAlign: 'center' }}
    >
      <SectionHeader tag="✦ Let's connect" title="Say Hello 👋🏻" center />

      <FadeIn>
        <div
          style={{
            maxWidth: '560px',
            margin: '0 auto',
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '30px',
            padding: '3.5rem',
            boxShadow: '0 10px 50px rgba(var(--accent-rgb),0.1)',
          }}
        >
          <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '17.5px' }}>
            I&apos;m always open to interesting conversations, collaborations, internships, or just
            a friendly hello. Don&apos;t be shy!
          </p>

          <a
            href="mailto:papryrahman59@gmail.com"
            style={{
              display: 'block',
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontSize: '1.4rem',
              color: 'var(--rose)',
              textDecoration: 'none',
              marginBottom: '2rem',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--brown)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--rose)')}
          >
            papryrahman59@gmail.com
          </a>

          <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }} />

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: 'transparent',
                  border: '1.5px solid var(--border)',
                  borderRadius: '50px',
                  padding: '0.5rem 1.2rem',
                  fontSize: '17px',
                  color: 'var(--warm)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  ; (e.currentTarget as HTMLElement).style.borderColor = 'var(--rose)'
                    ; (e.currentTarget as HTMLElement).style.color = 'var(--rose)'
                    ; (e.currentTarget as HTMLElement).style.background = 'var(--blush-light)'
                }}
                onMouseLeave={(e) => {
                  ; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    ; (e.currentTarget as HTMLElement).style.color = 'var(--warm)'
                    ; (e.currentTarget as HTMLElement).style.background = 'transparent'
                }}
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #contact { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

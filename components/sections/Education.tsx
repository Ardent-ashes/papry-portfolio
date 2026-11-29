'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const education = [
  {
    icon: '🎓',
    year: '2022 — Present',
    degree: 'B.Sc in Computer Science & Engineering',
    school: 'University of Dhaka · 4th Year, 2nd Semester',
    badge: '⭐ 3.81 / 4.00 CGPA',
  },
  {
    icon: '📖',
    year: '2019 — 2021',
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Holy Cross College · Science',
    badge: '⭐ 5.00 / 5.00 · Board Scholarship',
  },
]

export default function Education() {
  return (
    <section id="education" style={{ padding: '5.5rem 5rem', background: 'var(--blush-light)' }}>
      <SectionHeader tag="✦ My academic path" title="Education" />

      <FadeIn>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {education.map((e) => (
            <div
              key={e.degree}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '2rem 2.5rem',
                display: 'flex',
                gap: '2rem',
                alignItems: 'flex-start',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={(el) => {
                ; (el.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
                  ; (el.currentTarget as HTMLElement).style.boxShadow = '0 10px 35px rgba(var(--accent-rgb),0.13)'
              }}
              onMouseLeave={(el) => {
                ; (el.currentTarget as HTMLElement).style.transform = ''
                  ; (el.currentTarget as HTMLElement).style.boxShadow = ''
              }}
            >
              {/* Left accent bar */}
              <div
                style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0,
                  width: '4px',
                  background: 'linear-gradient(180deg, var(--blush-deep), var(--rose))',
                  borderRadius: '4px 0 0 4px',
                }}
              />
              <div style={{ fontSize: '2rem', flexShrink: 0 }}>{e.icon}</div>
              <div>
                <div style={{ fontSize: '14px', color: 'var(--rose)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                  {e.year}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.35rem', color: 'var(--text)', marginBottom: '0.2rem' }}>
                  {e.degree}
                </h3>
                <div style={{ color: 'var(--muted)', fontSize: '17px', marginBottom: '0.5rem' }}>{e.school}</div>
                <span
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                    background: 'var(--blush-light)',
                    border: '1px solid var(--border)',
                    borderRadius: '50px',
                    padding: '0.2rem 0.8rem',
                    fontSize: '15px',
                    color: 'var(--rose)',
                    fontWeight: 600,
                  }}
                >
                  {e.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #education { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

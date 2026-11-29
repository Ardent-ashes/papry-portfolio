'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const achievements = [
  {
    icon: '🏆',
    title: 'Champion — Nagasaki–Bangladesh Hackathon 2026',
    desc: 'Led Team CodeForCause to first place as team lead.',
    gold: true,
  },
  {
    icon: '🚩',
    title: 'Champion — DUCTF 2024',
    desc: '1st place in the Capture the Flag (cybersecurity) competition organized by University of Dhaka.',
    gold: true,
  },
  {
    icon: '🥇',
    title: 'Winner — Battle of Brains 2024',
    desc: "Girls Category winner in the competitive programming competition at University of Dhaka.",
    gold: false,
  },
  {
    icon: '🥈',
    title: 'Runner-up — DU Research Poster 2023',
    desc: 'Research poster on Machine Learning recognized by DU Research Society.',
    gold: false,
  },
  {
    icon: '🧪',
    title: 'Science Olympiad Prizes',
    desc: 'Multiple prizes in Chemistry & Biology olympiads during school years, plus various science competitions.',
    gold: false,
  },
  {
    icon: '📜',
    title: 'HSC Board Scholarship',
    desc: 'Awarded board scholarship for achieving a perfect 5.00/5.00 GPA in Higher Secondary.',
    gold: false,
  },
]

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: '5.5rem 5rem', background: 'var(--peach)', textAlign: 'center' }}>
      <SectionHeader tag="✦ Proud moments" title="Achievements" center />

      <FadeIn>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.2rem',
              maxWidth: '1100px',
              width: '100%',
              margin: '0 auto',
            }}
          >
            {achievements.map((a) => (
              <div
                key={a.title}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '24px',
                  padding: '2rem',
                  textAlign: 'center',
                  transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(-8px)';
                  el.style.boxShadow = '0 15px 40px rgba(var(--accent-rgb),0.18)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(0)';
                  el.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>{a.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.35rem',
                    color: a.gold ? 'transparent' : 'var(--text)',
                    background: a.gold ? 'linear-gradient(135deg, #b07d12, #a0522d)' : undefined,
                    WebkitBackgroundClip: a.gold ? 'text' : undefined,
                    WebkitTextFillColor: a.gold ? 'transparent' : undefined,
                    backgroundClip: a.gold ? 'text' : undefined,
                    marginBottom: '0.6rem',
                    fontWeight: 700,
                  }}
                >
                  {a.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '17px', lineHeight: 1.6 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #achievements { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

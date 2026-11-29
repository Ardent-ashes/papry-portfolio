'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const interests = [
  {
    icon: '🧠',
    title: 'Large Language Models',
    desc: 'How LLMs reason, where they fail, and how to evaluate and align their outputs with human intent.',
  },
  {
    icon: '💬',
    title: 'Natural Language Processing',
    desc: 'Building and analysing language technology that works on messy, real-world text.',
  },
  {
    icon: '🧬',
    title: 'Graph Neural Networks',
    desc: 'Learning on graph-structured data, with applications to small molecules.',
  },
  {
    icon: '🔊',
    title: 'Environmental Audio',
    desc: 'Classifying urban noise sources from field recordings, and testing whether models generalize.',
  },
]

export default function Research() {
  return (
    <section id="research" style={{ padding: '5.5rem 5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ What I explore" title="Research" />

      <FadeIn>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.2rem',
          }}
        >
          {interests.map((r) => (
            <div
              key={r.title}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '1.8rem',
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
              <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{r.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.35rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
                {r.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '17px', lineHeight: 1.7 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #research { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

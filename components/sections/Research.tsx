'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const interests = [
  {
    icon: '🧠',
    title: 'LLMs & NLP',
    desc: 'How large language models understand and generate language, and how they behave once real people start using them.',
  },
  {
    icon: '⚖️',
    title: 'Responsible AI & Fairness',
    desc: 'Auditing models for bias, and checking whether they serve every group of users equally well.',
  },
  {
    icon: '🧭',
    title: 'Alignment & Preference Optimization',
    desc: 'How models adapt to different users and stay aligned with human intent, including preference optimization with DPO.',
  },
  {
    icon: '📊',
    title: 'Model Evaluation',
    desc: 'Automated evaluation pipelines that audit response quality at scale, beyond a single benchmark score.',
  },
]

const publication = {
  kind: 'Findings of EACL 2027 · To appear',
  title: 'The Asymmetry of Adaptation: A Literacy-Conditioned Stratification Audit of LLMs',
  authors: ['Papry Rahman', 'Anirban Roy Sourov', 'Lubna Zahan Lamia', 'Mabsur Fatin Bin Hossain', 'Md Tanvir Alam', 'Md Mosaddek Khan'],
  venue: 'Findings of the European Chapter of the Association for Computational Linguistics (EACL 2027)',
}

export default function Research() {
  return (
    <section id="research" style={{ padding: '5.5rem 5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ What I explore" title="Research" />

      <FadeIn>
        <p style={{ color: 'var(--muted)', fontSize: '17.5px', lineHeight: 1.8, maxWidth: '900px', marginBottom: '2.5rem' }}>
          My research focuses on <strong style={{ color: 'var(--brown)' }}>Natural Language Processing, LLM evaluation and responsible AI</strong>.
          As an undergraduate researcher at the <strong style={{ color: 'var(--brown)' }}>Cognitive Agents and Interaction Lab (CAIL)</strong>, University
          of Dhaka, I study how large language models treat different groups of users: I audit them for fairness and bias, and ask how well
          they adapt to the people they serve while staying aligned.
        </p>
      </FadeIn>

      <FadeIn>
        {/* Featured publication */}
        <div
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '2rem 2.5rem',
            position: 'relative',
            overflow: 'hidden',
            marginBottom: '2.5rem',
          }}
        >
          {/* Left accent bar */}
          <div
            style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: '4px',
              background: 'linear-gradient(180deg, var(--blush-deep), var(--rose))',
            }}
          />
          <div style={{ fontSize: '14px', color: 'var(--rose)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            📄 {publication.kind}
          </div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--text)', lineHeight: 1.35, marginBottom: '0.5rem' }}>
            {publication.title}
          </h3>
          <div style={{ color: 'var(--muted)', fontSize: '16px', marginBottom: '0.3rem' }}>
            {publication.authors.map((name, i) => (
              <span key={name}>
                {i > 0 && ', '}
                {name === 'Papry Rahman' ? <strong style={{ color: 'var(--brown)' }}>{name}</strong> : name}
              </span>
            ))}
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '16px', fontStyle: 'italic' }}>{publication.venue}</div>
        </div>
      </FadeIn>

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

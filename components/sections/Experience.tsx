'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const timeline = [
  {
    icon: '🔬',
    date: 'August 2025 – Present',
    role: 'Undergraduate Researcher, AI Research & Development',
    company: 'Cognitive Agents and Interaction Lab (CAIL) · University of Dhaka',
    desc: 'Researching ethical and responsible AI with a focus on LLMs, including fairness evaluation, bias auditing and alignment. Built automated LLM evaluation pipelines in Python (PyTorch, Hugging Face Transformers) to audit model fairness and response quality across user groups, leading to a first-author paper accepted to Findings of EACL 2027. The lab is led by Dr. Md Mosaddek Khan.',
  },
  {
    icon: '🌱',
    date: 'August 2024 – December 2025',
    role: 'Full-Stack Developer',
    company: 'PEAK · Elderly-welfare venture',
    desc: 'Worked with the team on product planning, turned user needs into features, and built the platform end to end to document stories of aging women and raise awareness on health and social empowerment.',
  },
  {
    icon: '🖥️',
    date: 'December 2024 – May 2025',
    role: 'Intern',
    company: 'ICT Olympiad Bangladesh',
    desc: 'Prepared ICT-based learning materials and provided technical support for national-level Olympiad assessments, ensuring smooth execution for participants across the country.',
  },
  {
    icon: '💼',
    date: 'April 2025',
    role: 'Frontend Intern',
    company: 'Sociofi Technology',
    desc: 'Translated Figma designs into pixel-perfect, responsive user interfaces and applied UI/UX principles within a collaborative development workflow.',
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '5.5rem 5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ Where I've worked" title="Experience" />

      <FadeIn>
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: '18px', top: '10px', bottom: '10px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--blush), var(--blush-deep), var(--blush))',
            }}
          />

          {timeline.map((item, i) => (
            <div
              key={item.role}
              style={{
                display: 'flex',
                gap: '2rem',
                paddingBottom: i < timeline.length - 1 ? '2.5rem' : 0,
                position: 'relative',
              }}
            >
              {/* Dot */}
              <div
                style={{
                  width: '38px', height: '38px',
                  borderRadius: '50%',
                  background: 'white',
                  border: '2px solid var(--blush-deep)',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  zIndex: 1,
                  boxShadow: '0 2px 10px rgba(var(--accent-rgb),0.15)',
                }}
              >
                {item.icon}
              </div>

              {/* Content */}
              <div
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '1.4rem 1.8rem',
                  flex: 1,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => {
                  ; (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'
                    ; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 25px rgba(var(--accent-rgb),0.1)'
                }}
                onMouseLeave={(e) => {
                  ; (e.currentTarget as HTMLElement).style.transform = ''
                    ; (e.currentTarget as HTMLElement).style.boxShadow = ''
                }}
              >
                <div style={{ fontSize: '14px', color: 'var(--rose)', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '0.3rem' }}>
                  {item.date}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', color: 'var(--text)', marginBottom: '0.1rem' }}>
                  {item.role}
                </h3>
                <div style={{ fontSize: '15px', color: 'var(--warm)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  {item.company}
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '17px', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #experience { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

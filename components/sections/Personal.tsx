'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const hobbies = [
  { icon: '📚', label: 'Reading' },
  { icon: '🎨', label: 'Drawing & Art' },
  { icon: '🎵', label: 'Music' },
  { icon: '🍰', label: 'Baking' },
  { icon: '💃', label: 'Dance' },
  { icon: '🔭', label: 'Problem Solving' },
]

const extras = [
  {
    icon: '🎓',
    title: 'CSEDU Students\' Club',
    desc: 'Executive Member (former Cultural Secretary), organizing departmental events. Hosted freshers\' receptions, VisionX 2025 (a national project and ideathon competition) and the GS-JTI Bangladesh Day seminar 2026.',
  },
  {
    icon: '🤝',
    title: 'Conference & Hackathon Volunteering',
    desc: 'Coordinated session chairs at the IEEE COMPAS 2026 international conference (University of Dhaka, Oct 2026), and volunteered at Code Samurai 2022 & 2024, a Japan–Bangladesh joint hackathon.',
  },
  {
    icon: '🗣️',
    title: 'Debate & Cultural Activities',
    desc: 'Parliamentary debate, recitation and art.',
  },
  {
    icon: '🔬',
    title: 'Science Club — Holy Cross College',
    desc: 'Science fairs and olympiads — multiple prizes in Chemistry & Biology.',
  },
]

const goals = [
  'Pursue research in AI/ML and contribute meaningful work to the scientific community.',
  'Support humanitarian causes through technology — building tools that genuinely help people.',
  'Inspire and mentor more girls and kids to enter tech and feel they belong here.',
  'Build impactful products that serve communities in Bangladesh and beyond.',
]

const profiles = [
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/Ardent-ashes' },
  { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/papry-rahman/' },
  // { icon: '⌨️', label: 'Codeforces', href: 'https://codeforces.com/profile/yourusername' },  // 🔁 add your username, then uncomment
  // { icon: '🧩', label: 'LeetCode', href: 'https://leetcode.com/yourusername' },  // 🔁 add your username, then uncomment
  // { icon: '⚔️', label: 'HackerRank', href: 'https://hackerrank.com/yourusername' },  // 🔁 add your username, then uncomment
]

export default function Personal() {
  return (
    <section id="personal" style={{ padding: '5.5rem 5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ Beyond the code" title="Personal Corner 🌸" />

      {/* Hobbies — 3×2 grid */}
      <FadeIn>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--text)', marginBottom: '2.5rem', textAlign: 'center' }}>
          Hobbies & Interests
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', padding: '0 1rem', marginBottom: '4rem' }}>
          {hobbies.map((h, i) => (
            <div
              key={h.label}
              style={{
                position: 'relative',
                width: '140px',
                height: '140px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'white',
                border: '2px solid var(--border)',
                borderRadius: '38px', // Stable cute squircle shape
                boxShadow: '0 6px 0 var(--border)',
                transition: 'all 0.3s ease',
                cursor: 'default',
                padding: '1rem',
                textAlign: 'center',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = 'translateY(-5px)';
                el.style.boxShadow = '0 10px 0 var(--rose), 0 15px 30px rgba(var(--accent-rgb),0.1)';
                el.style.borderColor = 'var(--rose)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = '0 6px 0 var(--border)';
                el.style.borderColor = 'var(--border)';
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>{h.icon}</div>
              <p style={{
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--brown)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                margin: 0,
                lineHeight: 1.2,
                maxWidth: '100%',
                wordBreak: 'break-word'
              }}>
                {h.label}
              </p>

              {/* Little cute sparkle decorative element */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                fontSize: '0.8rem',
                opacity: 0.5,
              }}>✨</div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Clubs & Extracurriculars — Soft Floating Labels */}
      <FadeIn delay={0.1}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--text)', marginBottom: '2.5rem' }}>
          Clubs & Extracurriculars
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          marginBottom: '5rem'
        }}>
          {extras.map((e, i) => (
            <div
              key={e.title}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.2rem',
                position: 'relative',
              }}
              className="extra-floating-item"
            >
              {/* Soft decorative blob behind the icon */}
              <div style={{
                position: 'absolute',
                top: '-8px',
                left: '-8px',
                width: '56px',
                height: '56px',
                background: i % 2 === 0 ? 'var(--blush-light)' : '#e8f4f8',
                borderRadius: '50% 30% 50% 40%',
                opacity: 0.6,
                zIndex: 0,
                transform: `rotate(${i * 45}deg)`,
                transition: 'all 0.4s ease'
              }} className="extra-blob" />

              {/* Icon Bubble */}
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'white',
                  border: '1.5px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                  position: 'relative',
                  zIndex: 1,
                  flexShrink: 0,
                  transition: 'all 0.3s ease'
                }}
                className="extra-icon-bubble"
              >
                {e.icon}
              </div>

              <div style={{ position: 'relative', zIndex: 1, paddingTop: '0.2rem' }}>
                <h4 style={{
                  fontWeight: 700,
                  color: 'var(--brown)',
                  fontSize: '17.5px',
                  marginBottom: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'color 0.3s ease'
                }}>
                  {e.title}
                  {i === 0 && <span style={{ fontSize: '14px', opacity: 0.7 }}>⭐</span>}
                </h4>
                {e.desc && (
                  <p style={{
                    color: 'var(--muted)',
                    fontSize: '17px',
                    lineHeight: 1.6,
                    maxWidth: '320px'
                  }}>
                    {e.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <style>{`
          .extra-floating-item:hover .extra-blob {
            transform: scale(1.3) rotate(15deg);
            opacity: 0.8;
          }
          .extra-floating-item:hover .extra-icon-bubble {
            border-color: var(--rose);
            box-shadow: 0 8px 20px rgba(var(--accent-rgb),0.15);
            transform: translateY(-2px);
          }
          .extra-floating-item:hover h4 {
            color: var(--rose);
          }
        `}</style>
      </FadeIn>

      {/* Goals & Aspirations — Personal Reflection & Targets */}
      <FadeIn delay={0.15}>
        <div
          style={{
            background: 'linear-gradient(to bottom right, var(--blush-light) 0%, white 100%)',
            borderRadius: '30px',
            padding: '3rem 2.5rem',
            marginBottom: '4rem',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid var(--border)'
          }}
        >
          {/* Decorative quote mark */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            fontSize: '5rem',
            color: 'var(--rose)',
            opacity: 0.05,
            fontFamily: 'serif',
            lineHeight: 1
          }}>&ldquo;</div>

          <h4
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.2rem',
              color: 'var(--text)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
            }}
          >
            🌟 My Life Goals & Reflections
          </h4>

          {/* Life Thoughts / Philosophy Paragraph */}
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{
              color: 'var(--text)',
              fontSize: '17.5px',
              lineHeight: 1.8,
              fontStyle: 'italic',
              opacity: 0.9,
              maxWidth: '800px'
            }}>
              &quot;I believe that technology should be a bridge, not a barrier. My goal is to combine my technical research in AI/ML with a heartbeat of empathy — building tools that don&apos;t just solve problems, but genuinely improve the quality of human life while inspiring the next generation of girls to take their place in tech.&quot;
              <br />
              <span style={{ fontSize: '17px', color: 'var(--warm)', fontWeight: 600, fontStyle: 'normal', marginTop: '0.5rem', display: 'block' }}>
                — My Life Philosophy
              </span>
            </p>
          </div>

          {/* Divider */}
          <div style={{ width: '40px', height: '1px', background: 'var(--border)', marginBottom: '2rem' }} />

          {/* Career & Scannable Goals */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {goals.map((g, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.8rem',
                  color: 'var(--muted)',
                  fontSize: '17px',
                  background: 'rgba(255,255,255,0.4)',
                  padding: '1.2rem',
                  borderRadius: '18px',
                  border: '1px solid rgba(var(--accent-rgb),0.05)'
                }}
              >
                <span style={{
                  color: 'var(--rose)',
                  background: 'var(--blush-light)',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '13.5px',
                  flexShrink: 0,
                  marginTop: '1px'
                }}>✦</span>
                {g}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>



      <style>{`
        @media (max-width: 768px) {
          #personal { padding: 4rem 1.5rem !important; }
          #personal .hobby-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  )
}

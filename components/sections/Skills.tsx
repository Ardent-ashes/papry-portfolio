'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const categories = [
  { icon: '💬', title: 'Languages', skills: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'Dart', 'Rust', 'SQL'] },
  { icon: '⚙️', title: 'Backend', skills: ['FastAPI', 'Node.js', 'REST APIs', 'Pydantic', 'SQLAlchemy (async)', 'JWT Auth', 'TCP/HTTP Sockets', 'Multithreading'] },
  { icon: '🎨', title: 'Frontend & Mobile', skills: ['Next.js', 'React.js', 'Tailwind CSS', 'TanStack Query', 'shadcn/ui', 'Flutter', 'JavaFX', 'Figma'] },
  { icon: '🗄️', title: 'Databases', skills: ['PostgreSQL', 'PL/pgSQL', 'Row-Level Security', 'Supabase', 'MySQL', 'SQLite'] },
  { icon: '🤖', title: 'AI / ML', skills: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'LLM APIs', 'RAG', 'DPO', 'LLM Evaluation'] },
  { icon: '🔧', title: 'DevOps & Tools', skills: ['Git', 'GitHub', 'GitHub Actions (CI/CD)', 'Docker', 'Linux', 'Render', 'Vercel', 'pytest', 'Vitest'] },
]

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '5.5rem 5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ Tools of the trade" title="Skills & Technologies" />

      <FadeIn>
        {/* Background organic shape to break the section rectangle */}
        <div style={{
          position: 'absolute',
          top: '5%',
          left: '-10%',
          width: '40%',
          height: '80%',
          background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.03) 0%, transparent 70%)',
          borderRadius: '50% 100% 50% 100%',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            columnGap: '4rem',
            rowGap: '3.5rem',
            maxWidth: '1100px',
            margin: '0 auto',
          }}
        >
          {categories.map((cat, idx) => (
            <div
              key={cat.title}
              className="skill-group"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.2rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                <div
                  className="icon-spotlight"
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: 'white',
                    border: '1px solid var(--border)',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    transition: 'all 0.4s ease',
                    flexShrink: 0
                  }}
                >
                  {cat.icon}
                </div>

                <div>
                  <h4 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                    margin: 0,
                    letterSpacing: '0.02em'
                  }}>
                    {cat.title}
                  </h4>
                  {/* Elegant minimal underline */}
                  <div style={{
                    width: '30px',
                    height: '2px',
                    background: 'var(--rose)',
                    marginTop: '4px',
                    opacity: 0.4
                  }} />
                </div>
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                paddingLeft: '0.5rem' // Slight indent for flow
              }}>
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="skill-pill"
                    style={{
                      background: 'rgba(255,255,255,0.6)',
                      color: 'var(--warm)',
                      borderRadius: '50px',
                      padding: '0.45rem 1.1rem',
                      fontSize: '17px',
                      fontWeight: 500,
                      border: '1px solid var(--border)',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(4px)'
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <style>{`
          .skill-group:hover .icon-spotlight {
            transform: scale(1.1) rotate(10deg);
            border-color: var(--rose);
            box-shadow: 0 12px 25px rgba(var(--accent-rgb),0.12);
          }
          .skill-group:hover .skill-pill {
            background: white !important;
            border-color: var(--rose) !important;
            color: var(--rose) !important;
            transform: translateY(-2px);
          }
          @media (max-width: 1024px) {
            .skill-pill { font-size: 15px; }
          }
        `}</style>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #skills { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

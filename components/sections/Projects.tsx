'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const projects = [
  {
    emoji: '🍳',
    type: 'Mobile · Android',
    title: 'Kitchen Mate',
    desc: 'Real-time cooking app with a community platform for sharing recipes and cooking experiences.',
    tags: ['Flutter', 'Supabase', 'Python', 'ClarifAI'],
    link: 'https://github.com/yourusername/kitchen-mate', // 🔁 replace with your actual link
  },
  {
    emoji: '🍱',
    type: 'Web · Full Stack',
    title: 'TiffinTime',
    desc: 'Lunch subscription platform connecting students with local home cooks for healthy, affordable campus meals.',
    tags: ['Next.js', 'FastAPI', 'Supabase', 'SSLCommerz'],
    link: 'https://github.com/yourusername/tiffintime',
  },
  {
    emoji: '♻️',
    type: 'Web · Database',
    title: 'ReSync',
    desc: 'Web app for recycling and garbage management to encourage sustainable waste practices.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    link: 'https://github.com/yourusername/resync',
  },
  {
    emoji: '💬',
    type: 'Desktop · Networking',
    title: 'DevConnect',
    desc: 'Communication platform with messaging, file sharing, and collaborative code editing over TCP/HTTP.',
    tags: ['Python', 'TCP/HTTP'],
    link: 'https://github.com/yourusername/devconnect',
  },
  {
    emoji: '🎮',
    type: 'Game · SDL',
    title: 'Puzzle Mania',
    desc: 'Engaging puzzle game built with the SDL graphics framework in C and C++.',
    tags: ['C', 'C++', 'SDL'],
    link: 'https://github.com/yourusername/puzzle-mania',
  },
  {
    emoji: '📚',
    type: 'Desktop · OOP',
    title: 'Teacher-Student Portal',
    desc: 'Web-based classroom management portal for teachers and students with full CRUD functionality.',
    tags: ['Java', 'JavaFX', 'MySQL'],
    link: 'https://github.com/yourusername/student-portal',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '5.5rem 5rem', background: 'var(--blush-light)' }}>
      <SectionHeader tag="✦ Things I've built" title="Projects" />

      <FadeIn>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {projects.map((p) => (
            <div
              key={p.title}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '24px',
                overflow: 'hidden',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)'
                  ; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 50px rgba(212,115,122,0.15)'
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.transform = ''
                  ; (e.currentTarget as HTMLElement).style.boxShadow = ''
              }}
            >
              {/* 
                PROJECT IMAGE:
                Once you have screenshots, add them to /public/projects/
                and replace this placeholder with:
                <Image src="/projects/kitchen-mate.png" alt="Kitchen Mate" width={400} height={180}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              */}
              <div
                style={{
                  height: '180px',
                  background: 'linear-gradient(135deg, var(--blush-light) 0%, var(--blush) 60%, var(--peach) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontSize: '2.8rem',
                }}
              >
                {p.emoji}
                <span style={{ fontSize: '11px', color: 'var(--warm)', opacity: 0.6, fontStyle: 'italic', fontFamily: 'Nunito, sans-serif' }}>
                  image coming soon
                </span>
              </div>

              {/* Card body */}
              <div style={{ padding: '1.5rem 1.8rem 1.8rem' }}>
                <div style={{ fontSize: '11px', color: 'var(--rose)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  {p.type}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px', lineHeight: 1.7, marginBottom: '1rem' }}>
                  {p.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'var(--blush-light)',
                        color: 'var(--warm)',
                        borderRadius: '50px',
                        padding: '0.2rem 0.7rem',
                        fontSize: '11px',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--rose)',
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    border: '1.5px solid var(--blush-deep)',
                    borderRadius: '50px',
                    padding: '0.5rem 1.2rem',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--blush-light)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                >
                  Explore →
                </a>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #projects { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

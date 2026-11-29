'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

const projects: {
  emoji: string
  type: string
  title: string
  desc: string
  tags: string[]
  link?: string
  linkLabel?: string
}[] = [
  {
    emoji: '🔊',
    type: 'Research · Dataset & ML',
    title: 'NoisySoundBD',
    desc: 'Geotagged urban noise dataset of audio clips from Dhaka, recorded with our Android app SoundTag, with ML baselines for classifying traffic, construction and other noise sources.',
    tags: ['Python', 'SVM', 'Random Forest', 'MFCC', 'Android'],
    link: 'https://doi.org/10.17632/y35mpdn2jt.1',
    linkLabel: 'View Dataset →',
  },
  {
    emoji: '🏭',
    type: 'Web · AI · Full Stack',
    title: 'Meguri',
    desc: 'AI-powered B2B marketplace matching industrial surplus suppliers with manufacturers by material grade, dimensions and delivered cost. Features a multilingual AI listing assistant (English, Bangla, Japanese) with an offline fallback, atomic inventory updates in PL/pgSQL, automated tests and CI/CD. I led the development.',
    tags: ['LLM APIs', 'FastAPI', 'Supabase', 'Next.js'],
    link: 'https://github.com/Ardent-ashes/Monoloop',
  },
  {
    emoji: '🍱',
    type: 'Web · Full Stack',
    title: 'TiffinTime',
    desc: 'Subscription platform connecting students with local home cooks for affordable, healthy meals at campus pickup points, with full CRUD for meals, plans and orders, a FastAPI REST backend, a Next.js frontend and SSLCommerz payments.',
    tags: ['FastAPI', 'Supabase', 'SSLCommerz', 'Next.js'],
    link: 'https://github.com/Ardent-ashes/TiffinTime',
  },
  {
    emoji: '🍳',
    type: 'Mobile · Android',
    title: 'KitchenMate',
    desc: 'Smart cooking app that suggests recipes from the ingredients you have using Clarifai photo recognition, with grocery lists, multiple cooking timers, a cooking community and offline access to saved recipes.',
    tags: ['Flutter', 'Dart', 'Clarifai', 'Supabase'],
    link: 'https://github.com/Ardent-ashes/Android-Project-Pink-Flag',
  },
  {
    emoji: '♻️',
    type: 'Web · Database',
    title: 'ReSync',
    desc: 'Database-driven web app to track and optimize recycling and waste management on a relational PostgreSQL schema, with Supabase authentication, real-time statistics and a responsive Tailwind CSS and shadcn/ui interface.',
    tags: ['SQL', 'PostgreSQL', 'Supabase', 'Next.js'],
    link: 'https://github.com/Ardent-ashes/Recycle-Manager',
  },
  {
    emoji: '💬',
    type: 'Desktop · Networking',
    title: 'DevConnect',
    desc: 'Communication platform built from raw protocols: a multithreaded TCP socket chat server (broadcast, private and group chat with persistent history), an HTTP file-transfer server, and a collaborative code editor for Python, JS, Java, C and C++.',
    tags: ['TCP Sockets', 'HTTP', 'Python', 'SQLite'],
    link: 'https://github.com/Ardent-ashes/DevConnect',
  },
  {
    emoji: '📚',
    type: 'Desktop · OOP',
    title: 'Teacher-Student Portal',
    desc: 'Desktop portal where teachers and students manage academic workflows on one platform, structured around core OOP principles with a JavaFX interface and a MySQL database.',
    tags: ['Java', 'JavaFX', 'MySQL'],
    link: 'https://github.com/Ardent-ashes/OOP_Project_2024',
  },
  {
    emoji: '🎮',
    type: 'Game · SDL',
    title: 'Puzzle Mania',
    desc: 'Interactive 2D puzzle game built in C and C++ with SDL, implementing the core game loop, rendering, input handling and state management.',
    tags: ['C', 'C++', 'SDL'],
    link: 'https://github.com/Ardent-ashes/puzzlemania',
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
                  ; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 50px rgba(var(--accent-rgb),0.15)'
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
              </div>

              {/* Card body */}
              <div style={{ padding: '1.5rem 1.8rem 1.8rem' }}>
                <div style={{ fontSize: '14px', color: 'var(--rose)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  {p.type}
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
                  {p.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '17px', lineHeight: 1.7, marginBottom: '1rem' }}>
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
                        fontSize: '14px',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--rose)',
                      fontSize: '17px',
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
                    {p.linkLabel ?? 'Source Code →'}
                  </a>
                )}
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

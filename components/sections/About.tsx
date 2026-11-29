'use client'

import FadeIn from '@/components/FadeIn'
import SectionHeader from '@/components/SectionHeader'

export default function About() {
  return (
    <section id="about" style={{ padding: '0 5rem 5.5rem', background: 'var(--cream)' }}>
      <SectionHeader tag="✦ A little about me" title="Who I Am" />

      <FadeIn>
        <div>
          {[
            { id: 0, content: <span>Hi! I&apos;m <strong style={{ color: 'var(--brown)' }}>Papry</strong>, a final-year Computer Science &amp; Engineering student at the University of Dhaka. My research interests lie in <strong style={{ color: 'var(--brown)' }}>Large Language Models, Natural Language Processing and Artificial Intelligence</strong>, where I draw on mathematical foundations and algorithmic thinking to tackle complex, data-driven problems from the real world.</span> },
            { id: 1, content: <span>Alongside research, I build software end to end, from FastAPI backends and PostgreSQL databases to web and mobile apps in Next.js and Flutter. I&apos;m the first author of a paper accepted at <strong style={{ color: 'var(--brown)' }}>Findings of EACL 2027</strong>, and I led my team to win the <strong style={{ color: 'var(--brown)' }}>Nagasaki–Bangladesh Hackathon 2026</strong>. Beyond the code, I care deeply about <strong style={{ color: 'var(--brown)' }}>making tech more accessible</strong>, especially for girls and kids.</span> },
            { id: 2, content: <span>When I&apos;m not at my laptop, you&apos;ll find me reading, drawing, dancing, baking, or listening to music. 🌸</span> },
          ].map((item) => (
            <p key={item.id} style={{ color: 'var(--muted)', marginBottom: '1rem', fontSize: '17.5px', lineHeight: 1.8 }}>{item.content}</p>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          #about { padding: 4rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}

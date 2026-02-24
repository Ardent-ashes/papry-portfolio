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
            { id: 0, content: <span>Hi! I&apos;m <strong style={{ color: 'var(--brown)' }}>Papry</strong>, a passionate Computer Science student at the University of Dhaka. I love the intersection of technology, creativity, and impact — whether that means building a food delivery app for students or training AI models to be better at code.</span> },
            { id: 1, content: <span>I&apos;ve competed in programming contests, won a CTF, presented ML research, and worked across full-stack development and data annotation. But beyond the code, I care deeply about <strong style={{ color: 'var(--brown)' }}>making tech more accessible</strong> — especially for girls and kids.</span> },
            { id: 2, content: <span>When I&apos;m not at my laptop, you&apos;ll find me reading, drawing, dancing, baking, or listening to music. 🌸</span> },
          ].map((item) => (
            <p key={item.id} style={{ color: 'var(--muted)', marginBottom: '1rem', fontSize: '15px', lineHeight: 1.8 }}>{item.content}</p>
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

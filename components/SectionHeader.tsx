interface SectionHeaderProps {
  tag: string
  title: string
  center?: boolean
}

export default function SectionHeader({ tag, title, center = false }: SectionHeaderProps) {
  return (
    <div style={{ textAlign: center ? 'center' : 'left', marginBottom: '2.5rem' }}>
      <div
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: '1.2rem',
          color: 'var(--warm)',
          marginBottom: '0.3rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          justifyContent: center ? 'center' : 'flex-start',
        }}
      >
        {tag}
      </div>
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
          fontWeight: 600,
          color: 'var(--text)',
          lineHeight: 1.2,
          marginBottom: 0,
        }}
      >
        {title}
      </h2>
    </div>
  )
}

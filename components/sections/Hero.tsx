'use client'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '90vh',
        display: 'grid',
        gridTemplateColumns: '1fr',
        alignItems: 'center',
        gap: '4rem',
        padding: '8rem 5rem 0',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--cream)',
      }}
    >
      {/* Background blobs */}
      <div
        style={{
          position: 'absolute', top: '-100px', right: '-100px',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(var(--soft-rgb),0.35) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', bottom: '-80px', left: '200px',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(200,216,192,0.2) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }}
      />

      {/* Text */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: '1.5rem',
            color: 'var(--warm)',
            marginBottom: '0.5rem',
            animation: 'fadeUp 0.6s 0.1s ease both',
          }}
        >
          Hello there, I&apos;m
        </div>

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(3rem, 5vw, 5rem)',
            fontWeight: 600,
            lineHeight: 1.05,
            color: 'var(--text)',
            marginBottom: '1rem',
            animation: 'fadeUp 0.6s 0.25s ease both',
          }}
        >
          Papry <em style={{ color: 'var(--rose)' }}>Rahman</em>
        </h1>

        <div
          style={{
            fontSize: '1rem',
            color: 'var(--muted)',
            fontWeight: 400,
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            animation: 'fadeUp 0.6s 0.4s ease both',
          }}
        >
          <span
            className="pulse-dot"
            style={{
              width: '8px', height: '8px',
              borderRadius: '50%',
              background: 'var(--blush-deep)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          CS Student · Full Stack Developer · Research Enthusiast
        </div>

        <p
          style={{
            color: 'var(--muted)',
            maxWidth: '480px',
            fontSize: '17.5px',
            marginBottom: '2.5rem',
            animation: 'fadeUp 0.6s 0.55s ease both',
          }}
        >
          A final-year Computer Science student at University of Dhaka who loves building
          things, solving problems, and making technology a little more human. ✨
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            animation: 'fadeUp 0.6s 0.7s ease both',
          }}
        >
          <a href="#projects" className="btn-rose">See My Work</a>
          <a href="#contact" className="btn-outline">Say Hello 👋</a>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .btn-rose {
          padding: 0.75rem 1.8rem;
          border-radius: 50px;
          font-family: 'Nunito', sans-serif;
          font-size: 15.5px;
          font-weight: 600;
          letter-spacing: 0.05em;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          background: var(--rose);
          color: white;
          border: none;
          box-shadow: 0 4px 20px rgba(var(--accent-rgb),0.35);
          transition: all 0.25s;
        }
        .btn-rose:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(var(--accent-rgb),0.45); }
        .btn-outline {
          padding: 0.75rem 1.8rem;
          border-radius: 50px;
          font-family: 'Nunito', sans-serif;
          font-size: 15.5px;
          font-weight: 600;
          letter-spacing: 0.05em;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          background: transparent;
          color: var(--rose);
          border: 1.5px solid var(--blush-deep);
          transition: all 0.25s;
        }
        .btn-outline:hover { background: var(--blush-light); }
        @media (max-width: 768px) {
          section { grid-template-columns: 1fr !important; padding: 6rem 1.5rem 3rem !important; }
          section > div:last-child { display: none; }
        }
      `}</style>
    </section>
  )
}

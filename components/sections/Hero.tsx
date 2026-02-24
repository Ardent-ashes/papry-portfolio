'use client'

import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '90vh',
        display: 'grid',
        gridTemplateColumns: '1fr 420px',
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
          background: 'radial-gradient(circle, rgba(242,196,196,0.35) 0%, transparent 70%)',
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
          CS Student · Full Stack Developer · ML Enthusiast
        </div>

        <p
          style={{
            color: 'var(--muted)',
            maxWidth: '480px',
            fontSize: '14.5px',
            marginBottom: '2.5rem',
            animation: 'fadeUp 0.6s 0.55s ease both',
          }}
        >
          A 3rd-year Computer Science student at University of Dhaka who loves building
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

      {/* Photo */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'center',
          animation: 'fadeUp 0.7s 0.4s ease both',
        }}
      >
        <div
          className="blob-animate"
          style={{
            width: '340px',
            height: '380px',
            borderRadius: '60% 40% 55% 45% / 50% 55% 45% 50%',
            background: 'linear-gradient(145deg, var(--blush-light) 0%, var(--blush) 60%, var(--blush-deep) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(212,115,122,0.2)',
          }}
        >
          {/* 
            TO ADD YOUR PHOTO:
            1. Put your image in the /public folder, e.g. /public/papry.jpg
            2. Replace the div below with:
               <Image src="/papry.jpg" alt="Papry Rahman" width={280} height={320}
                 style={{ borderRadius: '50% 40% 50% 40% / 45% 50% 45% 50%', objectFit: 'cover' }} />
          */}
          <div
            style={{
              width: '280px', height: '320px',
              borderRadius: '50% 40% 50% 40% / 45% 50% 45% 50%',
              background: 'linear-gradient(180deg, #f5d5d5 0%, #e8b0b0 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            <span style={{ fontSize: '4rem' }}>🌸</span>
            <span style={{ fontSize: '13px', color: 'var(--warm)', fontWeight: 500 }}>Your photo here</span>
            <span style={{ fontSize: '11px', color: 'var(--warm)', opacity: 0.6, fontStyle: 'italic' }}>
              replace with your image
            </span>
          </div>

          {/* Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px', right: '-10px',
              background: 'white',
              borderRadius: '50px',
              padding: '0.5rem 1rem',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--rose)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              border: '1px solid var(--border)',
            }}
          >
            ✦ 3.79 CGPA
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .btn-rose {
          padding: 0.75rem 1.8rem;
          borderRadius: 50px;
          fontFamily: 'Nunito', sans-serif;
          fontSize: 13px;
          fontWeight: 600;
          letterSpacing: 0.05em;
          cursor: pointer;
          textDecoration: none;
          display: inline-block;
          background: var(--rose);
          color: white;
          border: none;
          boxShadow: 0 4px 20px rgba(212,115,122,0.35);
          transition: all 0.25s;
        }
        .btn-rose:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(212,115,122,0.45); }
        .btn-outline {
          padding: 0.75rem 1.8rem;
          border-radius: 50px;
          font-family: 'Nunito', sans-serif;
          font-size: 13px;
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

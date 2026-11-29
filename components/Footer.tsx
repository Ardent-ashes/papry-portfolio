export default function Footer() {
  return (
    <footer
      style={{
        padding: '2rem 5rem',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'var(--muted)',
        fontSize: '15px',
        background: 'var(--cream)',
      }}
    >
      <span>© 2026 Papry Rahman</span>
      <span
        style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: '1rem',
          color: 'var(--rose)',
        }}
      >
        made with love & lots of tea 🍵
      </span>
    </footer>
  )
}

'use client'

export default function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: '#414143',
        height: '82px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 55px',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-open-sans), Open Sans, sans-serif',
          fontSize: '17px',
          color: '#e5e5e5',
          margin: 0,
        }}
      >
        Copyright 2026 &copy; Ashii
      </p>
      <nav aria-label="Legal">
        <a
          href="/privacy"
          style={{
            fontFamily: 'var(--font-open-sans), sans-serif',
            fontSize: '17px',
            color: '#e5e5e5',
            textDecoration: 'none',
            transition: 'color 150ms ease-out',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.color = 'white'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.color = '#e5e5e5'
          }}
        >
          Privacy Policy &mdash; Terms of Service
        </a>
      </nav>
    </footer>
  )
}

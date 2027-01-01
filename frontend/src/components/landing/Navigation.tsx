import { useState } from 'react'
import { Link } from 'react-router'
import { Menu, X, CodeXml } from 'lucide-react'

export function Logo({ href = '#top' }: { href?: string }) {
  return (
    <a href={href} className="brand">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path d="M2 11 11 2H32L24 10H11L2 19Z" />
        <path d="M2 22 11 13H25L18 20H12L2 30Z" opacity=".75" />
      </svg>
      FlowForge
    </a>
  )
}

export function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap navigation">
        <Logo />
        <nav className={open ? 'expanded' : ''} onClick={() => setOpen(false)}>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#templates">Templates</a>
          <a className="flex items-center gap-2" href="https://github.com/not-simple-abhi/flowForge">
            <CodeXml size={17} /> GitHub
          </a>
          <Link to="/login">Sign in</Link>
        </nav>
        <Link className="btn primary" to="/register">
          Get started
        </Link>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

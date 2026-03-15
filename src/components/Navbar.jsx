import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Gamepad2, Instagram } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Booking', path: '/booking' },
  { label: 'Schedule', path: '/schedule' },
  { label: 'Games', path: '/games' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(8,8,16,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    }}>
      <div className="container" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:'68px' }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:'0.6rem' }}>
          <div style={{
            width:'36px', height:'36px', borderRadius:'8px',
            background:'linear-gradient(135deg, var(--accent-green), var(--accent-blue))',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow: '0 0 20px rgba(0,255,136,0.4)',
          }}>
            <Gamepad2 size={20} color="#080810" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', letterSpacing:'0.1em', lineHeight:1, color:'var(--text-primary)' }}>
              GAMING<span style={{ color:'var(--accent-green)' }}>LAB</span>
            </div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.55rem', letterSpacing:'0.15em', color:'var(--text-muted)', lineHeight:1 }}>
              CAFE PLAYSTATION
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display:'flex', alignItems:'center', gap:'0.25rem' }} className="desktop-nav">
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} style={{
              padding:'0.5rem 1rem',
              borderRadius:'6px',
              fontFamily:'var(--font-body)',
              fontWeight: 600,
              fontSize:'0.95rem',
              letterSpacing:'0.05em',
              textDecoration:'none',
              color: location.pathname === link.path ? 'var(--accent-green)' : 'var(--text-secondary)',
              background: location.pathname === link.path ? 'rgba(0,255,136,0.08)' : 'transparent',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { if(location.pathname !== link.path) { e.target.style.color='var(--text-primary)'; e.target.style.background='rgba(255,255,255,0.05)'; }}}
            onMouseLeave={e => { if(location.pathname !== link.path) { e.target.style.color='var(--text-secondary)'; e.target.style.background='transparent'; }}}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
          <a href="https://instagram.com/gaming_lab.id" target="_blank" rel="noopener noreferrer"
            style={{ color:'var(--text-muted)', transition:'color 0.2s', padding:'0.4rem' }}
            onMouseEnter={e=>e.currentTarget.style.color='#e1306c'}
            onMouseLeave={e=>e.currentTarget.style.color='var(--text-muted)'}
          >
            <Instagram size={18} />
          </a>
          <Link to="/booking" className="btn btn-primary" style={{ padding:'0.55rem 1.25rem', fontSize:'0.875rem' }}>
            Book Sekarang
          </Link>
          {/* Mobile menu */}
          <button onClick={() => setOpen(!open)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-primary)', padding:'0.4rem', display:'none' }} className="mobile-menu-btn">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div style={{
          position:'absolute', top:'68px', left:0, right:0,
          background:'rgba(8,8,16,0.98)', backdropFilter:'blur(20px)',
          borderBottom:'1px solid var(--border)',
          padding:'1rem 1.5rem 1.5rem',
        }}>
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} style={{
              display:'block', padding:'0.875rem 0',
              borderBottom:'1px solid var(--border)',
              color: location.pathname === link.path ? 'var(--accent-green)' : 'var(--text-primary)',
              textDecoration:'none',
              fontFamily:'var(--font-body)',
              fontWeight:600,
              fontSize:'1.1rem',
              letterSpacing:'0.05em',
            }}>
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

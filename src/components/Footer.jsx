import { Link } from 'react-router-dom';
import { Instagram, MapPin, Clock, Phone, Gamepad2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ borderTop:'1px solid var(--border)', background:'var(--bg-secondary)', paddingTop:'3rem', paddingBottom:'2rem', marginTop:'auto' }}>
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))', gap:'2rem', marginBottom:'2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.6rem', marginBottom:'1rem' }}>
              <div style={{ width:'32px', height:'32px', borderRadius:'6px', background:'linear-gradient(135deg, var(--accent-green), var(--accent-blue))', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Gamepad2 size={18} color="#080810" strokeWidth={2.5} />
              </div>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', letterSpacing:'0.1em' }}>
                GAMING<span style={{ color:'var(--accent-green)' }}>LAB</span>
              </span>
            </div>
            <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem', lineHeight:1.7, marginBottom:'1rem' }}>
              Cafe PlayStation premium di Semarang. Nikmati pengalaman gaming terbaik dengan ruangan VIP & Reguler berteknologi PS5.
            </p>
            <a href="https://instagram.com/gaming_lab.id" target="_blank" rel="noopener noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:'0.4rem', color:'var(--text-muted)', fontSize:'0.875rem', textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.color='#e1306c'}
              onMouseLeave={e=>e.currentTarget.style.color='var(--text-muted)'}
            >
              <Instagram size={15} /> @gaming_lab.id
            </a>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', letterSpacing:'0.15em', color:'var(--accent-green)', marginBottom:'1rem', textTransform:'uppercase' }}>Navigasi</div>
            {[['/', 'Home'], ['/booking', 'Booking'], ['/schedule', 'Live Schedule'], ['/games', 'Game Library']].map(([path, label]) => (
              <Link key={path} to={path} style={{ display:'block', color:'var(--text-secondary)', textDecoration:'none', fontSize:'0.9rem', marginBottom:'0.5rem', transition:'color 0.2s' }}
                onMouseEnter={e=>e.target.style.color='var(--text-primary)'}
                onMouseLeave={e=>e.target.style.color='var(--text-secondary)'}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Info */}
          <div>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', letterSpacing:'0.15em', color:'var(--accent-green)', marginBottom:'1rem', textTransform:'uppercase' }}>Informasi</div>
            <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
              <div style={{ display:'flex', gap:'0.6rem', color:'var(--text-secondary)', fontSize:'0.875rem' }}>
                <MapPin size={15} style={{ flexShrink:0, marginTop:'2px', color:'var(--accent-green)' }} />
                <span>Semarang, Jawa Tengah, Indonesia</span>
              </div>
              <div style={{ display:'flex', gap:'0.6rem', color:'var(--text-secondary)', fontSize:'0.875rem' }}>
                <Clock size={15} style={{ flexShrink:0, marginTop:'2px', color:'var(--accent-green)' }} />
                <div>
                  <div>Sen–Jum: 12:00 – 00:00</div>
                  <div>Sab–Min: 10:00 – 02:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop:'1px solid var(--border)', paddingTop:'1.5rem', display:'flex', flexWrap:'wrap', gap:'0.75rem', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ color:'var(--text-muted)', fontSize:'0.8rem', fontFamily:'var(--font-mono)' }}>
            © 2025 Gaming Lab. All rights reserved.
          </span>
          <span style={{ color:'var(--text-muted)', fontSize:'0.8rem' }}>
            Made with ❤️ for gamers in Semarang
          </span>
        </div>
      </div>
    </footer>
  );
}

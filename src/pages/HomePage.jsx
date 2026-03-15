import { Link } from 'react-router-dom';
import { Gamepad2, Star, Clock, Shield, ChevronRight, ArrowRight, Users, Tv, Wifi, Zap } from 'lucide-react';
import { rooms } from '../data/data';

// Hero section
function HeroSection() {
  return (
    <section style={{ minHeight:'100vh', display:'flex', alignItems:'center', position:'relative', overflow:'hidden', paddingTop:'68px' }}>
      {/* Background effects */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,255,136,0.06) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'20%', right:'-10%', width:'600px', height:'600px', borderRadius:'50%', background:'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)', pointerEvents:'none' }} />
      {/* Grid lines */}
      <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize:'60px 60px', pointerEvents:'none' }} />

      <div className="container" style={{ position:'relative', zIndex:1 }}>
        <div style={{ maxWidth:'820px' }}>
          <div style={{ marginBottom:'1.5rem' }}>
            <span className="badge badge-green" style={{ animation:'pulse-glow 2s ease infinite' }}>
              <span className="status-dot available" />
              Open Sekarang
            </span>
          </div>

          <h1 className="heading-xl" style={{ marginBottom:'1.5rem', lineHeight:0.95 }}>
            ARENA GAMING<br />
            <span className="gradient-text">TERBAIK DI</span><br />
            SEMARANG
          </h1>

          <p style={{ fontSize:'1.15rem', color:'var(--text-secondary)', maxWidth:'520px', lineHeight:1.7, marginBottom:'2.5rem' }}>
            Cafe PlayStation premium dengan 4 Ruangan VIP dan 2 Reguler. Semua PS5, semua 4K.
            Booking mudah, gaming maksimal.
          </p>

          <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', marginBottom:'3.5rem' }}>
            <Link to="/booking" className="btn btn-primary" style={{ fontSize:'1.05rem', padding:'0.875rem 2rem' }}>
              <Gamepad2 size={18} /> Book Sekarang
            </Link>
            <Link to="/schedule" className="btn btn-outline">
              Live Schedule <ChevronRight size={16} />
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'2.5rem' }}>
            {[
              { val: '6', label: 'Ruangan Gaming' },
              { val: '20+', label: 'Game Tersedia' },
              { val: 'PS5', label: 'Semua Console' },
              { val: '4K', label: 'Semua TV' },
            ].map(s => (
              <div key={s.val}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--accent-green)', lineHeight:1 }}>{s.val}</div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', letterSpacing:'0.1em', color:'var(--text-muted)', textTransform:'uppercase', marginTop:'0.25rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating room preview cards */}
        <div style={{ position:'absolute', right:0, top:'50%', transform:'translateY(-50%)', display:'flex', flexDirection:'column', gap:'0.75rem', opacity:0.7 }} className="hero-cards">
          {rooms.slice(0,3).map((room, i) => (
            <div key={room.id} style={{
              background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:'10px',
              padding:'0.75rem 1rem', display:'flex', alignItems:'center', gap:'0.75rem',
              animation:`float ${2.5+i*0.5}s ease-in-out infinite`,
              animationDelay:`${i*0.3}s`,
              minWidth:'200px',
            }}>
              <span className="status-dot" style={{ flexShrink:0 }} />
              <div>
                <div style={{ fontWeight:700, fontSize:'0.8rem' }}>{room.name}</div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)' }}>
                  Rp {room.pricePerHour.toLocaleString('id-ID')}/jam
                </div>
              </div>
              <span className="badge badge-green" style={{ fontSize:'0.6rem', padding:'0.15rem 0.5rem' }}>{room.type}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:1024px){.hero-cards{display:none!important}}`}</style>
    </section>
  );
}

// Features
function FeaturesSection() {
  const features = [
    { icon: <Tv size={22} />, title: 'TV 4K & OLED', desc: 'Semua ruangan dilengkapi TV 4K/OLED dengan ukuran 43" hingga 65" untuk visual terbaik.' },
    { icon: <Zap size={22} />, title: 'PS5 Eksklusif', desc: 'Console PS5 original dengan DualSense controller di setiap ruangan tanpa terkecuali.' },
    { icon: <Shield size={22} />, title: 'Ruang Privat VIP', desc: '4 ruangan VIP dengan pintu terkunci, AC private, dan fasilitas premium.' },
    { icon: <Wifi size={22} />, title: 'WiFi Kencang', desc: 'Internet fiber berkecepatan tinggi tersedia di seluruh area untuk gaming online.' },
    { icon: <Clock size={22} />, title: 'Booking Mudah', desc: 'Reservasi ruangan online dalam hitungan menit. Pilih jam, pilih ruangan, konfirmasi.' },
    { icon: <Users size={22} />, title: 'Max 6 Pemain', desc: 'VIP Room Gamma muat hingga 6 orang — perfect untuk turnamen mini bersama teman.' },
  ];

  return (
    <section className="section" style={{ background:'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <div className="section-label" style={{ justifyContent:'center' }}>Fasilitas</div>
          <h2 className="heading-lg">Kenapa Pilih Gaming Lab?</h2>
        </div>
        <div className="grid-3">
          {features.map((f, i) => (
            <div key={i} className="card" style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              <div style={{ width:'44px', height:'44px', borderRadius:'10px', background:'rgba(0,255,136,0.1)', border:'1px solid rgba(0,255,136,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent-green)' }}>
                {f.icon}
              </div>
              <div>
                <h3 className="heading-md" style={{ marginBottom:'0.4rem', fontSize:'1.1rem' }}>{f.title}</h3>
                <p style={{ color:'var(--text-secondary)', fontSize:'0.9rem', lineHeight:1.65 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Rooms preview
function RoomsPreview() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:'3rem', flexWrap:'wrap', gap:'1rem' }}>
          <div>
            <div className="section-label">Ruangan</div>
            <h2 className="heading-lg">Pilih Ruanganmu</h2>
          </div>
          <Link to="/booking" className="btn btn-outline" style={{ fontSize:'0.875rem' }}>
            Lihat Semua & Booking <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-3">
          {rooms.map((room) => (
            <div key={room.id} className="card" style={{ position:'relative', overflow:'hidden' }}>
              {/* Type badge */}
              <div style={{ position:'absolute', top:'1rem', right:'1rem' }}>
                <span className={`badge ${room.type === 'VIP' ? 'badge-purple' : 'badge-blue'}`}>
                  {room.type}
                </span>
              </div>

              {/* Visual */}
              <div style={{
                height:'120px', borderRadius:'8px', marginBottom:'1.25rem',
                background: room.type === 'VIP'
                  ? 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(0,212,255,0.05))'
                  : 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(0,255,136,0.05))',
                border:`1px solid ${room.type === 'VIP' ? 'rgba(139,92,246,0.2)' : 'rgba(0,212,255,0.2)'}`,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'3rem', color: room.type === 'VIP' ? 'var(--accent-purple)' : 'var(--accent-blue)', opacity:0.8, lineHeight:1 }}>{room.tvSize}</div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)', letterSpacing:'0.1em' }}>TV SIZE</div>
                </div>
              </div>

              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', letterSpacing:'0.05em', marginBottom:'0.4rem' }}>{room.name}</h3>
              <p style={{ color:'var(--text-secondary)', fontSize:'0.85rem', lineHeight:1.6, marginBottom:'1rem' }}>{room.description}</p>

              <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem', marginBottom:'1.25rem' }}>
                {room.features.slice(0,3).map(f => (
                  <span key={f} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid var(--border)', borderRadius:'4px', padding:'0.2rem 0.5rem', fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{f}</span>
                ))}
                {room.features.length > 3 && <span style={{ fontSize:'0.72rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', padding:'0.2rem 0.5rem' }}>+{room.features.length-3} more</span>}
              </div>

              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', color:'var(--accent-green)' }}>
                    Rp {room.pricePerHour.toLocaleString('id-ID')}
                  </span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--text-muted)' }}>/jam</span>
                </div>
                <Link to={`/booking?room=${room.id}`} className="btn btn-primary" style={{ padding:'0.5rem 1rem', fontSize:'0.8rem' }}>
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing
function PricingBanner() {
  return (
    <section className="section-sm" style={{ background:'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{
          background:'linear-gradient(135deg, rgba(0,255,136,0.06), rgba(0,212,255,0.04))',
          border:'1px solid var(--border-accent)',
          borderRadius:'20px',
          padding:'2.5rem',
          display:'flex',
          flexWrap:'wrap',
          gap:'1.5rem',
          justifyContent:'space-between',
          alignItems:'center',
        }}>
          <div>
            <div className="section-label">Harga</div>
            <h2 className="heading-lg" style={{ marginBottom:'0.5rem' }}>Harga Terjangkau,<br />Quality Premium</h2>
            <p style={{ color:'var(--text-secondary)' }}>Mulai dari Rp 25.000/jam untuk Regular, Rp 50.000/jam untuk VIP</p>
          </div>
          <div style={{ display:'flex', gap:'1.5rem', flexWrap:'wrap' }}>
            <div className="card" style={{ textAlign:'center', minWidth:'140px' }}>
              <div className="badge badge-blue" style={{ marginBottom:'0.75rem', justifyContent:'center' }}>Regular</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--accent-blue)' }}>25K</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)' }}>/JAM</div>
            </div>
            <div className="card" style={{ textAlign:'center', minWidth:'140px', borderColor:'rgba(139,92,246,0.3)' }}>
              <div className="badge badge-purple" style={{ marginBottom:'0.75rem', justifyContent:'center' }}>VIP</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--accent-purple)' }}>50K</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)' }}>/JAM</div>
            </div>
            <div className="card" style={{ textAlign:'center', minWidth:'140px', borderColor:'rgba(139,92,246,0.5)' }}>
              <div className="badge badge-purple" style={{ marginBottom:'0.75rem', justifyContent:'center' }}>VIP Gamma</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--accent-purple)' }}>65K</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)' }}>/JAM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA
function CTASection() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign:'center' }}>
        <div className="section-label" style={{ justifyContent:'center' }}>CTA</div>
        <h2 className="heading-lg" style={{ marginBottom:'1rem' }}>Siap Mulai Gaming?</h2>
        <p style={{ color:'var(--text-secondary)', maxWidth:'460px', margin:'0 auto 2rem', fontSize:'1.05rem' }}>
          Booking ruangan favorit kamu sekarang dan nikmati pengalaman gaming level berikutnya.
        </p>
        <div style={{ display:'flex', justifyContent:'center', gap:'1rem', flexWrap:'wrap' }}>
          <Link to="/booking" className="btn btn-primary" style={{ fontSize:'1.05rem', padding:'0.875rem 2rem' }}>
            <Gamepad2 size={18} /> Booking Sekarang
          </Link>
          <Link to="/games" className="btn btn-ghost">
            Lihat Game Library
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <RoomsPreview />
      <PricingBanner />
      <CTASection />
    </>
  );
}

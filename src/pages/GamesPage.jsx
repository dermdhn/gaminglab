import { useState } from 'react';
import { games, genres } from '../data/data';
import { Search, Star, Users, Plus, CheckCircle, Send } from 'lucide-react';
import { useBooking } from '../hooks/useBookingStore';

export default function GamesPage() {
  const { showToast } = useBooking();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Semua');
  const [showRequest, setShowRequest] = useState(false);
  const [requestForm, setRequestForm] = useState({ game:'', reason:'' });
  const [submitted, setSubmitted] = useState(false);
  const [requests, setRequests] = useState([]);

  const filtered = games.filter(g => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === 'Semua' || g.genre === genre;
    return matchSearch && matchGenre;
  });

  const popular = games.filter(g => g.popular);

  const handleRequest = () => {
    if (!requestForm.game.trim()) return;
    setRequests(prev => [...prev, { ...requestForm, id: Date.now() }]);
    setSubmitted(true);
    showToast(`Request game "${requestForm.game}" berhasil dikirim! 🎮`);
    setTimeout(() => { setShowRequest(false); setSubmitted(false); setRequestForm({ game:'', reason:'' }); }, 2000);
  };

  return (
    <div style={{ paddingTop:'68px', minHeight:'100vh' }}>
      {/* Header */}
      <div style={{ background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'2rem 0' }}>
        <div className="container">
          <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'space-between', alignItems:'flex-end' }}>
            <div>
              <div className="section-label">Library</div>
              <h1 className="heading-lg">Game Library</h1>
              <p style={{ color:'var(--text-secondary)', marginTop:'0.25rem' }}>{games.length} game tersedia di semua ruangan</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowRequest(!showRequest)}>
              <Plus size={16} /> Request Game
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding:'2rem 1.5rem' }}>
        {/* Request Form */}
        {showRequest && (
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:'12px', padding:'1.5rem', marginBottom:'2rem' }}>
            {submitted ? (
              <div style={{ textAlign:'center', padding:'1rem 0' }}>
                <CheckCircle size={36} color="var(--accent-green)" style={{ marginBottom:'0.75rem' }} />
                <div style={{ fontWeight:700, fontSize:'1.1rem', marginBottom:'0.25rem' }}>Request Terkirim!</div>
                <p style={{ color:'var(--text-secondary)', fontSize:'0.875rem' }}>Kami akan segera meninjau request kamu.</p>
              </div>
            ) : (
              <>
                <h3 className="heading-md" style={{ marginBottom:'1.25rem', fontSize:'1.1rem' }}>🎮 Request Game Baru</h3>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }}>
                  <div>
                    <label className="input-label">Nama Game *</label>
                    <input className="input" placeholder="Contoh: GTA VI, FC 25..." value={requestForm.game} onChange={e => setRequestForm(p=>({...p,game:e.target.value}))} />
                  </div>
                  <div>
                    <label className="input-label">Alasan / Genre</label>
                    <input className="input" placeholder="Action, multiplayer seru, dll" value={requestForm.reason} onChange={e => setRequestForm(p=>({...p,reason:e.target.value}))} />
                  </div>
                </div>
                {requests.length > 0 && (
                  <div style={{ marginBottom:'1rem', padding:'0.75rem', background:'rgba(255,255,255,0.03)', borderRadius:'8px' }}>
                    <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)', marginBottom:'0.5rem', letterSpacing:'0.1em' }}>REQUEST SEBELUMNYA ({requests.length})</div>
                    {requests.slice(-3).map(r => (
                      <div key={r.id} style={{ display:'flex', gap:'0.5rem', alignItems:'center', fontSize:'0.8rem', color:'var(--text-secondary)', marginBottom:'0.25rem' }}>
                        <span style={{ color:'var(--accent-green)' }}>✓</span> {r.game}
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display:'flex', gap:'0.75rem' }}>
                  <button className="btn btn-primary" onClick={handleRequest} disabled={!requestForm.game.trim()} style={{ opacity: requestForm.game.trim() ? 1 : 0.4 }}>
                    <Send size={15} /> Kirim Request
                  </button>
                  <button className="btn btn-ghost" onClick={() => setShowRequest(false)}>Batal</button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Popular */}
        <div style={{ marginBottom:'2.5rem' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'1.25rem' }}>
            <div className="section-label" style={{ marginBottom:0 }}>🔥 Populer</div>
          </div>
          <div style={{ display:'flex', gap:'0.75rem', overflowX:'auto', paddingBottom:'0.5rem' }}>
            {popular.map(g => (
              <div key={g.id} style={{
                background:'var(--bg-card)', border:'1px solid var(--border)',
                borderRadius:'10px', padding:'1rem', minWidth:'140px', flexShrink:0,
                transition:'all 0.2s', cursor:'default',
              }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--border-accent)'; e.currentTarget.style.transform='translateY(-3px)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='none'; }}
              >
                <div style={{ fontSize:'2rem', marginBottom:'0.5rem', textAlign:'center' }}>{g.cover}</div>
                <div style={{ fontWeight:700, fontSize:'0.8rem', lineHeight:1.2, marginBottom:'0.3rem' }}>{g.title}</div>
                <div style={{ fontSize:'0.65rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)', marginBottom:'0.4rem' }}>{g.genre}</div>
                <div style={{ display:'flex', alignItems:'center', gap:'0.3rem' }}>
                  <Star size={10} color="#f59e0b" fill="#f59e0b" />
                  <span style={{ fontSize:'0.7rem', color:'var(--text-secondary)' }}>{g.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display:'flex', gap:'0.75rem', marginBottom:'1.5rem', flexWrap:'wrap' }}>
          <div style={{ position:'relative', flex:1, minWidth:'200px' }}>
            <Search size={15} style={{ position:'absolute', left:'0.875rem', top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
            <input className="input" placeholder="Cari game..." value={search} onChange={e=>setSearch(e.target.value)} style={{ paddingLeft:'2.5rem' }} />
          </div>
          <select className="input" value={genre} onChange={e=>setGenre(e.target.value)} style={{ width:'auto', minWidth:'140px' }}>
            {genres.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>

        {/* Game Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:'1rem' }}>
          {filtered.map(g => (
            <div key={g.id} className="card" style={{ padding:'1rem' }}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-3px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='none'}
            >
              <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem', textAlign:'center' }}>{g.cover}</div>
              <div style={{ fontWeight:700, fontSize:'0.9rem', marginBottom:'0.3rem', lineHeight:1.2 }}>{g.title}</div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem', marginBottom:'0.75rem' }}>
                <span className="badge badge-blue" style={{ fontSize:'0.6rem', padding:'0.1rem 0.5rem' }}>{g.genre}</span>
                {g.popular && <span className="badge badge-green" style={{ fontSize:'0.6rem', padding:'0.1rem 0.5rem' }}>Hot 🔥</span>}
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'0.3rem' }}>
                  <Star size={11} color="#f59e0b" fill="#f59e0b" />
                  <span style={{ fontSize:'0.75rem', color:'var(--text-secondary)' }}>{g.rating}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:'0.3rem', fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>
                  <Users size={11} /> {g.players}P
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign:'center', padding:'4rem 0', color:'var(--text-muted)' }}>
            <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>🎮</div>
            <p>Tidak ada game yang cocok dengan pencarianmu.</p>
            <button className="btn btn-outline" style={{ marginTop:'1rem' }} onClick={()=>setShowRequest(true)}>
              Request Game Ini
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { rooms, generateTimeSlots } from '../data/data';
import { useBooking } from '../hooks/useBookingStore';
import { Calendar, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const today = new Date().toISOString().split('T')[0];

function getHourRange(date) {
  const day = new Date(date).getDay();
  const isWeekend = day === 0 || day === 6;
  return { start: isWeekend ? 10 : 12, end: isWeekend ? 26 : 24 };
}

function formatHour(h) {
  const actual = h >= 24 ? h - 24 : h;
  return `${String(actual).padStart(2,'0')}:00`;
}

export default function SchedulePage() {
  const [date, setDate] = useState(today);
  const { getAllBookingsForDate, isSlotBooked } = useBooking();
  const { start, end } = getHourRange(date);
  const hours = Array.from({ length: end - start }, (_, i) => start + i);
  const bookingsForDate = getAllBookingsForDate(date);

  const getCellStatus = (roomId, hour) => isSlotBooked(roomId, date, hour);

  const getBookingAtSlot = (roomId, hour) => {
    return bookingsForDate.find(b =>
      b.roomId === roomId && hour >= b.startHour && hour < b.startHour + b.duration
    );
  };

  const getBookingStart = (roomId, hour) => {
    const b = bookingsForDate.find(b => b.roomId === roomId && b.startHour === hour);
    return b || null;
  };

  const now = new Date();
  const currentHour = now.getHours();
  const isToday = date === today;

  return (
    <div style={{ paddingTop:'68px', minHeight:'100vh' }}>
      {/* Header */}
      <div style={{ background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'2rem 0' }}>
        <div className="container">
          <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'space-between', alignItems:'flex-end' }}>
            <div>
              <div className="section-label">Jadwal</div>
              <h1 className="heading-lg">Live Schedule</h1>
              <p style={{ color:'var(--text-secondary)', marginTop:'0.25rem' }}>Ketersediaan ruangan secara real-time</p>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
              <div>
                <label className="input-label"><Calendar size={12} style={{ display:'inline' }} /> Pilih Tanggal</label>
                <input type="date" className="input" value={date} min={today}
                  onChange={e => setDate(e.target.value)} style={{ colorScheme:'dark', width:'auto' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding:'2rem 1.5rem' }}>
        {/* Legend */}
        <div style={{ display:'flex', gap:'1.5rem', marginBottom:'2rem', flexWrap:'wrap' }}>
          {[
            { label:'Tersedia', color:'var(--accent-green)', bg:'rgba(0,255,136,0.1)' },
            { label:'Sudah Dibook', color:'var(--accent-red)', bg:'rgba(255,51,102,0.1)' },
            { label:'Jam Sekarang', color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
          ].map(l => (
            <div key={l.label} style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
              <div style={{ width:'14px', height:'14px', borderRadius:'3px', background:l.bg, border:`1.5px solid ${l.color}` }} />
              <span style={{ fontSize:'0.8rem', color:'var(--text-secondary)', fontFamily:'var(--font-mono)' }}>{l.label}</span>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ overflowX:'auto', borderRadius:'12px', border:'1px solid var(--border)' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'700px' }}>
            <thead>
              <tr style={{ background:'var(--bg-card)' }}>
                <th style={{ padding:'0.875rem 1rem', textAlign:'left', fontFamily:'var(--font-mono)', fontSize:'0.7rem', letterSpacing:'0.1em', color:'var(--text-muted)', borderBottom:'1px solid var(--border)', width:'140px', position:'sticky', left:0, background:'var(--bg-card)', zIndex:10 }}>
                  RUANGAN
                </th>
                {hours.map(h => (
                  <th key={h} style={{
                    padding:'0.6rem 0.3rem',
                    fontFamily:'var(--font-mono)', fontSize:'0.65rem',
                    color: isToday && h === currentHour ? '#f59e0b' : 'var(--text-muted)',
                    borderBottom:'1px solid var(--border)',
                    borderLeft:'1px solid var(--border)',
                    minWidth:'52px',
                    background: isToday && h === currentHour ? 'rgba(245,158,11,0.05)' : 'var(--bg-card)',
                  }}>
                    {formatHour(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room, ri) => (
                <tr key={room.id} style={{ borderBottom: ri < rooms.length-1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{
                    padding:'0.75rem 1rem',
                    position:'sticky', left:0, zIndex:5,
                    background:'var(--bg-secondary)',
                    borderRight:'1px solid var(--border)',
                  }}>
                    <div style={{ fontWeight:700, fontSize:'0.85rem', lineHeight:1.2 }}>{room.name}</div>
                    <span className={`badge ${room.type === 'VIP' ? 'badge-purple' : 'badge-blue'}`} style={{ fontSize:'0.6rem', padding:'0.1rem 0.5rem', marginTop:'0.25rem' }}>{room.type}</span>
                  </td>
                  {hours.map(h => {
                    const booked = getCellStatus(room.id, h);
                    const booking = getBookingAtSlot(room.id, h);
                    const isStart = getBookingStart(room.id, h);
                    const isCurrentHour = isToday && h === currentHour;

                    return (
                      <td key={h} style={{
                        padding:'0.25rem',
                        borderLeft:'1px solid var(--border)',
                        background: isCurrentHour ? 'rgba(245,158,11,0.04)' : 'transparent',
                        position:'relative',
                      }}>
                        <div style={{
                          borderRadius:'4px',
                          height:'48px',
                          background: booked
                            ? 'rgba(255,51,102,0.12)'
                            : isCurrentHour
                            ? 'rgba(245,158,11,0.08)'
                            : 'rgba(0,255,136,0.06)',
                          border: `1px solid ${booked ? 'rgba(255,51,102,0.3)' : isCurrentHour ? 'rgba(245,158,11,0.3)' : 'rgba(0,255,136,0.15)'}`,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          overflow:'hidden',
                          cursor: booked ? 'default' : 'pointer',
                          transition:'all 0.15s',
                        }}
                        onClick={() => !booked && window.open(`/booking?room=${room.id}`, '_self')}
                        title={booked && booking ? `Dibook: ${booking.name}` : 'Tersedia - Klik untuk booking'}
                        >
                          {isStart ? (
                            <div style={{ textAlign:'center', padding:'0 2px' }}>
                              <div style={{ fontSize:'0.6rem', fontFamily:'var(--font-mono)', color:'var(--accent-red)', lineHeight:1, fontWeight:700 }}>BOOKED</div>
                              <div style={{ fontSize:'0.55rem', color:'rgba(255,51,102,0.7)', lineHeight:1.2, marginTop:'1px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:'44px' }}>{booking?.name}</div>
                            </div>
                          ) : booked ? null : (
                            <span style={{ fontSize:'0.6rem', fontFamily:'var(--font-mono)', color:'rgba(0,255,136,0.5)' }}>✓</span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary cards */}
        <div className="grid-3" style={{ marginTop:'2rem' }}>
          {rooms.map(room => {
            const totalSlots = hours.length;
            const bookedSlots = hours.filter(h => isSlotBooked(room.id, date, h)).length;
            const pct = Math.round((bookedSlots / totalSlots) * 100);
            return (
              <div key={room.id} className="card" style={{ padding:'1rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:'0.875rem' }}>{room.name}</div>
                    <span className={`badge ${room.type === 'VIP' ? 'badge-purple' : 'badge-blue'}`} style={{ fontSize:'0.6rem', marginTop:'0.25rem' }}>{room.type}</span>
                  </div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.75rem', color: pct > 70 ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                    {100 - pct}% free
                  </div>
                </div>
                <div style={{ height:'6px', background:'rgba(255,255,255,0.08)', borderRadius:'3px', overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${pct}%`, background: pct > 70 ? 'var(--accent-red)' : 'var(--accent-green)', borderRadius:'3px', transition:'width 0.4s' }} />
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:'0.5rem' }}>
                  <span style={{ fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{bookedSlots}/{totalSlots} jam terisi</span>
                  <Link to={`/booking?room=${room.id}`} style={{ fontSize:'0.7rem', color:'var(--accent-green)', textDecoration:'none', fontFamily:'var(--font-mono)' }}>
                    Book →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

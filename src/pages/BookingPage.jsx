import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { rooms, generateTimeSlots } from '../data/data';
import { useBooking } from '../hooks/useBookingStore';
import { CheckCircle, ChevronRight, User, Calendar, Clock, Home, CreditCard } from 'lucide-react';

const today = new Date().toISOString().split('T')[0];

// Step indicator
function StepBar({ step }) {
  const steps = ['Pilih Ruangan', 'Pilih Waktu', 'Data Pemesan', 'Konfirmasi'];
  return (
    <div style={{ display:'flex', alignItems:'center', marginBottom:'2.5rem', overflowX:'auto', gap:'0' }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', flex:i < steps.length-1 ? 1 : 'none' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', flexShrink:0 }}>
            <div style={{
              width:'32px', height:'32px', borderRadius:'50%',
              background: i < step ? 'var(--accent-green)' : i === step ? 'rgba(0,255,136,0.15)' : 'rgba(255,255,255,0.06)',
              border: `2px solid ${i <= step ? 'var(--accent-green)' : 'var(--border)'}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              color: i < step ? '#080810' : i === step ? 'var(--accent-green)' : 'var(--text-muted)',
              fontFamily:'var(--font-mono)', fontWeight:700, fontSize:'0.8rem',
              transition:'all 0.3s',
            }}>
              {i < step ? <CheckCircle size={16} /> : i+1}
            </div>
            <span style={{ fontWeight:600, fontSize:'0.8rem', color: i === step ? 'var(--text-primary)' : 'var(--text-muted)', whiteSpace:'nowrap', display: window.innerWidth < 500 && i !== step ? 'none' : 'block' }}>
              {s}
            </span>
          </div>
          {i < steps.length-1 && (
            <div style={{ flex:1, height:'1px', background: i < step ? 'var(--accent-green)' : 'var(--border)', margin:'0 0.75rem', minWidth:'20px' }} />
          )}
        </div>
      ))}
    </div>
  );
}

// Step 1: Room selection
function Step1Room({ selected, onSelect }) {
  return (
    <div>
      <h2 className="heading-md" style={{ marginBottom:'1.5rem' }}>Pilih Ruangan</h2>
      <div className="grid-2" style={{ gap:'1rem' }}>
        {rooms.map(room => (
          <div key={room.id} onClick={() => onSelect(room)}
            style={{
              background: selected?.id === room.id ? 'rgba(0,255,136,0.06)' : 'var(--bg-card)',
              border: `2px solid ${selected?.id === room.id ? 'var(--accent-green)' : 'var(--border)'}`,
              borderRadius:'12px', padding:'1.25rem', cursor:'pointer',
              transition:'all 0.2s',
              boxShadow: selected?.id === room.id ? 'var(--glow-green)' : 'none',
            }}
          >
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
              <div>
                <span className={`badge ${room.type === 'VIP' ? 'badge-purple' : 'badge-blue'}`} style={{ marginBottom:'0.5rem' }}>{room.type}</span>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', letterSpacing:'0.04em' }}>{room.name}</h3>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', color:'var(--accent-green)' }}>
                  {(room.pricePerHour/1000).toFixed(0)}K
                </div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.6rem', color:'var(--text-muted)' }}>/JAM</div>
              </div>
            </div>
            <div style={{ display:'flex', gap:'1rem', marginBottom:'0.75rem' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'0.35rem', color:'var(--text-secondary)', fontSize:'0.8rem' }}>
                <Home size={13} /> Kapasitas: {room.capacity} orang
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:'0.35rem', color:'var(--text-secondary)', fontSize:'0.8rem' }}>
                <span>📺</span> {room.tvSize}
              </div>
            </div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.3rem' }}>
              {room.features.slice(0,4).map(f => (
                <span key={f} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid var(--border)', borderRadius:'4px', padding:'0.15rem 0.5rem', fontSize:'0.7rem', color:'var(--text-muted)', fontFamily:'var(--font-mono)' }}>{f}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Step 2: Date & Time
function Step2DateTime({ room, date, setDate, startHour, setStartHour, duration, setDuration }) {
  const { isSlotBooked } = useBooking();
  const slots = generateTimeSlots(date || today);

  const isBooked = (hour) => isSlotBooked(room?.id, date, parseInt(hour));

  return (
    <div>
      <h2 className="heading-md" style={{ marginBottom:'1.5rem' }}>Pilih Tanggal & Waktu</h2>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1.5rem' }}>
        <div>
          <label className="input-label"><Calendar size={12} style={{ display:'inline' }} /> Tanggal</label>
          <input type="date" className="input" value={date} min={today}
            onChange={e => { setDate(e.target.value); setStartHour(''); }}
            style={{ colorScheme:'dark' }}
          />
        </div>
        <div>
          <label className="input-label"><Clock size={12} style={{ display:'inline' }} /> Durasi (jam)</label>
          <select className="input" value={duration} onChange={e => setDuration(parseInt(e.target.value))}>
            {[1,2,3,4,5,6].map(d => <option key={d} value={d}>{d} Jam — Rp {((room?.pricePerHour||0)*d).toLocaleString('id-ID')}</option>)}
          </select>
        </div>
      </div>

      <label className="input-label" style={{ marginBottom:'0.75rem', display:'block' }}>
        <Clock size={12} style={{ display:'inline' }} /> Jam Mulai
      </label>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(90px, 1fr))', gap:'0.5rem' }}>
        {slots.map(slot => {
          const h = parseInt(slot.value);
          const booked = isBooked(h);
          const sel = startHour === slot.value;
          return (
            <button key={slot.value} disabled={booked} onClick={() => setStartHour(slot.value)}
              style={{
                padding:'0.6rem 0.4rem',
                borderRadius:'6px',
                fontFamily:'var(--font-mono)',
                fontSize:'0.8rem',
                cursor: booked ? 'not-allowed' : 'pointer',
                background: sel ? 'var(--accent-green)' : booked ? 'rgba(255,51,102,0.08)' : 'rgba(255,255,255,0.04)',
                border: `1.5px solid ${sel ? 'var(--accent-green)' : booked ? 'rgba(255,51,102,0.25)' : 'var(--border)'}`,
                color: sel ? '#080810' : booked ? 'var(--accent-red)' : 'var(--text-secondary)',
                transition:'all 0.15s',
                fontWeight: sel ? 700 : 400,
              }}
            >
              {slot.label}
              {booked && <div style={{ fontSize:'0.55rem', marginTop:'1px' }}>Penuh</div>}
            </button>
          );
        })}
      </div>

      {startHour && room && (
        <div style={{ marginTop:'1.5rem', background:'rgba(0,255,136,0.06)', border:'1px solid var(--border-accent)', borderRadius:'10px', padding:'1rem 1.25rem' }}>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--accent-green)', marginBottom:'0.5rem', letterSpacing:'0.1em' }}>RINGKASAN SESI</div>
          <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'0.5rem' }}>
            <div style={{ fontSize:'0.9rem', color:'var(--text-secondary)' }}>
              {room.name} — {date} {startHour} ({duration}h)
            </div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', color:'var(--accent-green)' }}>
              Rp {(room.pricePerHour * duration).toLocaleString('id-ID')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Step 3: User data
function Step3Form({ form, setForm }) {
  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div>
      <h2 className="heading-md" style={{ marginBottom:'1.5rem' }}>Data Pemesan</h2>
      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
        <div>
          <label className="input-label"><User size={12} style={{ display:'inline' }} /> Nama Lengkap *</label>
          <input className="input" placeholder="Contoh: Budi Santoso" value={form.name} onChange={e=>update('name',e.target.value)} />
        </div>
        <div>
          <label className="input-label">No. WhatsApp *</label>
          <input className="input" placeholder="+62 8xx xxxx xxxx" value={form.phone} onChange={e=>update('phone',e.target.value)} />
        </div>
        <div>
          <label className="input-label">Game yang Ingin Dimainkan (opsional)</label>
          <input className="input" placeholder="Contoh: Tekken 8, FIFA 25" value={form.games} onChange={e=>update('games',e.target.value)} />
        </div>
        <div>
          <label className="input-label">Catatan / Request Khusus (opsional)</label>
          <textarea className="input" rows={3} placeholder="Ada permintaan khusus? Tulis di sini..." value={form.notes} onChange={e=>update('notes',e.target.value)} style={{ resize:'vertical' }} />
        </div>
      </div>
    </div>
  );
}

// Step 4: Confirmation
function Step4Confirm({ room, date, startHour, duration, form }) {
  return (
    <div>
      <h2 className="heading-md" style={{ marginBottom:'1.5rem' }}>Konfirmasi Booking</h2>
      <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:'12px', overflow:'hidden', marginBottom:'1.5rem' }}>
        <div style={{ background:'linear-gradient(135deg, rgba(0,255,136,0.08), transparent)', padding:'1.25rem', borderBottom:'1px solid var(--border)' }}>
          <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', letterSpacing:'0.15em', color:'var(--accent-green)', marginBottom:'0.25rem' }}>BOOKING DETAILS</div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem' }}>{room?.name}</div>
        </div>
        <div style={{ padding:'1.25rem', display:'grid', gap:'0.75rem' }}>
          {[
            ['Tanggal', date],
            ['Jam Mulai', startHour],
            ['Durasi', `${duration} Jam`],
            ['Nama', form.name],
            ['WhatsApp', form.phone],
            ...(form.games ? [['Game Request', form.games]] : []),
            ...(form.notes ? [['Catatan', form.notes]] : []),
          ].map(([k, v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', gap:'1rem' }}>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.75rem', color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.08em', flexShrink:0 }}>{k}</span>
              <span style={{ color:'var(--text-primary)', fontSize:'0.9rem', textAlign:'right' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px solid var(--border)', padding:'1rem 1.25rem', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.75rem', color:'var(--text-muted)', letterSpacing:'0.1em' }}>TOTAL BAYAR</span>
          <span style={{ fontFamily:'var(--font-display)', fontSize:'2rem', color:'var(--accent-green)' }}>
            Rp {((room?.pricePerHour||0) * duration).toLocaleString('id-ID')}
          </span>
        </div>
      </div>
      <div style={{ background:'rgba(255,193,7,0.06)', border:'1px solid rgba(255,193,7,0.2)', borderRadius:'8px', padding:'1rem', fontSize:'0.85rem', color:'#fbbf24' }}>
        💡 Pembayaran dilakukan langsung di lokasi. Booking ini akan dikonfirmasi via WhatsApp oleh staff Gaming Lab.
      </div>
    </div>
  );
}

// Success screen
function SuccessScreen({ bookingId, onReset }) {
  return (
    <div style={{ textAlign:'center', padding:'3rem 1rem' }}>
      <div style={{ width:'80px', height:'80px', borderRadius:'50%', background:'rgba(0,255,136,0.1)', border:'2px solid var(--accent-green)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem', boxShadow:'var(--glow-green)' }}>
        <CheckCircle size={40} color="var(--accent-green)" />
      </div>
      <h2 className="heading-lg" style={{ marginBottom:'0.5rem' }}>Booking Berhasil!</h2>
      <p style={{ color:'var(--text-secondary)', marginBottom:'1rem' }}>
        Staff Gaming Lab akan menghubungi kamu via WhatsApp untuk konfirmasi.
      </p>
      <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:'10px', display:'inline-block', padding:'0.75rem 2rem', marginBottom:'2rem' }}>
        <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text-muted)', letterSpacing:'0.1em' }}>BOOKING ID</div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:'1.8rem', color:'var(--accent-green)' }}>{bookingId}</div>
      </div>
      <div style={{ display:'flex', justifyContent:'center', gap:'1rem', flexWrap:'wrap' }}>
        <button className="btn btn-primary" onClick={onReset}><Gamepad2 size={16} /> Booking Lagi</button>
      </div>
    </div>
  );
}

import { Gamepad2 } from 'lucide-react';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const { addBooking, isSlotBooked, showToast } = useBooking();

  const [step, setStep] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [date, setDate] = useState(today);
  const [startHour, setStartHour] = useState('');
  const [duration, setDuration] = useState(2);
  const [form, setForm] = useState({ name:'', phone:'', games:'', notes:'' });
  const [bookingId, setBookingId] = useState(null);

  useEffect(() => {
    const roomId = searchParams.get('room');
    if (roomId) {
      const room = rooms.find(r => r.id === roomId);
      if (room) { setSelectedRoom(room); setStep(1); }
    }
  }, [searchParams]);

  const canNext = () => {
    if (step === 0) return !!selectedRoom;
    if (step === 1) return date && startHour;
    if (step === 2) return form.name.trim() && form.phone.trim();
    return true;
  };

  const handleNext = () => {
    if (step === 3) {
      // Submit
      const h = parseInt(startHour);
      // Check availability again
      for (let i = 0; i < duration; i++) {
        if (isSlotBooked(selectedRoom.id, date, h + i)) {
          showToast('Slot tidak tersedia, pilih jam lain.', 'error');
          return;
        }
      }
      const id = addBooking({
        roomId: selectedRoom.id,
        date,
        startHour: h,
        duration,
        name: form.name,
        phone: form.phone,
        games: form.games,
        notes: form.notes,
      });
      setBookingId(id);
      showToast(`Booking ${id} berhasil!`);
    } else {
      setStep(s => s + 1);
    }
  };

  const handleReset = () => {
    setStep(0); setSelectedRoom(null); setDate(today);
    setStartHour(''); setDuration(2); setForm({ name:'', phone:'', games:'', notes:'' });
    setBookingId(null);
  };

  return (
    <div style={{ paddingTop:'68px', minHeight:'100vh' }}>
      <div style={{ background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', padding:'2rem 0' }}>
        <div className="container">
          <div className="section-label">Reservasi</div>
          <h1 className="heading-lg">Booking Ruangan</h1>
        </div>
      </div>

      <div className="container" style={{ padding:'2.5rem 1.5rem', maxWidth:'740px', margin:'0 auto' }}>
        {bookingId ? (
          <SuccessScreen bookingId={bookingId} onReset={handleReset} />
        ) : (
          <>
            <StepBar step={step} />

            {step === 0 && <Step1Room selected={selectedRoom} onSelect={r => { setSelectedRoom(r); setStartHour(''); }} />}
            {step === 1 && <Step2DateTime room={selectedRoom} date={date} setDate={setDate} startHour={startHour} setStartHour={setStartHour} duration={duration} setDuration={setDuration} />}
            {step === 2 && <Step3Form form={form} setForm={setForm} />}
            {step === 3 && <Step4Confirm room={selectedRoom} date={date} startHour={startHour} duration={duration} form={form} />}

            <div style={{ display:'flex', justifyContent:'space-between', marginTop:'2rem', paddingTop:'1.5rem', borderTop:'1px solid var(--border)' }}>
              <button className="btn btn-ghost" onClick={() => setStep(s => Math.max(0,s-1))} disabled={step === 0} style={{ opacity: step === 0 ? 0.4 : 1 }}>
                ← Kembali
              </button>
              <button className="btn btn-primary" onClick={handleNext} disabled={!canNext()} style={{ opacity: canNext() ? 1 : 0.4 }}>
                {step === 3 ? <><CreditCard size={16} /> Konfirmasi Booking</> : <>Lanjut <ChevronRight size={16} /></>}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

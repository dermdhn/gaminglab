import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { useBooking } from '../hooks/useBookingStore';

export default function Toast() {
  const { toast, showToast } = useBooking();
  if (!toast) return null;

  return (
    <div className="toast">
      {toast.type === 'success'
        ? <CheckCircle size={20} color="var(--accent-green)" />
        : <AlertCircle size={20} color="var(--accent-red)" />}
      <span style={{ flex:1, fontFamily:'var(--font-body)', fontWeight:600 }}>{toast.message}</span>
      <button onClick={() => showToast(null)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', padding:'0' }}>
        <X size={16} />
      </button>
    </div>
  );
}

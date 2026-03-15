import { Routes, Route } from 'react-router-dom';
import { BookingProvider } from './hooks/useBookingStore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import SchedulePage from './pages/SchedulePage';
import GamesPage from './pages/GamesPage';

export default function App() {
  return (
    <BookingProvider>
      <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
        <Navbar />
        <main style={{ flex:1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/games" element={<GamesPage />} />
          </Routes>
        </main>
        <Footer />
        <Toast />
      </div>
    </BookingProvider>
  );
}

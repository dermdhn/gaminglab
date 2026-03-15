// Rooms Data
export const rooms = [
  {
    id: 'vip-1',
    name: 'VIP Room Alpha',
    type: 'VIP',
    capacity: 4,
    tvSize: '55"',
    console: 'PS5',
    pricePerHour: 50000,
    features: ['PS5 Console', 'TV 55" 4K', 'Sofa Premium', 'AC Private', 'Lock Door', 'Mini Fridge'],
    description: 'Ruangan VIP eksklusif dengan sofa premium dan TV 4K terbesar. Ideal untuk sesi gaming intens bersama teman.',
    color: '#8b5cf6',
  },
  {
    id: 'vip-2',
    name: 'VIP Room Beta',
    type: 'VIP',
    capacity: 4,
    tvSize: '55"',
    console: 'PS5',
    pricePerHour: 50000,
    features: ['PS5 Console', 'TV 55" 4K', 'Sofa Premium', 'AC Private', 'Lock Door', 'Mini Fridge'],
    description: 'Pengalaman gaming premium dengan setup terbaik dan suasana ruangan yang nyaman dan privat.',
    color: '#8b5cf6',
  },
  {
    id: 'vip-3',
    name: 'VIP Room Gamma',
    type: 'VIP',
    capacity: 6,
    tvSize: '65"',
    console: 'PS5',
    pricePerHour: 65000,
    features: ['PS5 Console', 'TV 65" 4K OLED', 'Sofa L-Shape', 'AC Private', 'Lock Door', 'Mini Bar', 'Surround Sound'],
    description: 'Ruangan VIP terbesar kami dengan TV OLED 65" dan sistem surround sound untuk pengalaman gaming sinematik.',
    color: '#8b5cf6',
  },
  {
    id: 'vip-4',
    name: 'VIP Room Delta',
    type: 'VIP',
    capacity: 4,
    tvSize: '55"',
    console: 'PS5',
    pricePerHour: 50000,
    features: ['PS5 Console', 'TV 55" 4K', 'Sofa Premium', 'AC Private', 'Lock Door', 'Mini Fridge'],
    description: 'VIP room dengan tema futuristik dan dekorasi unik. Perfect untuk photoshoot gaming.',
    color: '#8b5cf6',
  },
  {
    id: 'reg-1',
    name: 'Regular Room 01',
    type: 'Regular',
    capacity: 2,
    tvSize: '43"',
    console: 'PS5',
    pricePerHour: 25000,
    features: ['PS5 Console', 'TV 43" FHD', 'Bean Bag', 'AC Shared'],
    description: 'Ruangan reguler nyaman dengan PS5 dan TV Full HD. Pilihan terbaik untuk gaming solo atau berdua.',
    color: '#00d4ff',
  },
  {
    id: 'reg-2',
    name: 'Regular Room 02',
    type: 'Regular',
    capacity: 2,
    tvSize: '43"',
    console: 'PS5',
    pricePerHour: 25000,
    features: ['PS5 Console', 'TV 43" FHD', 'Bean Bag', 'AC Shared'],
    description: 'Ruangan reguler yang cozy untuk sesi gaming santai. Tersedia berbagai pilihan game.',
    color: '#00d4ff',
  },
];

// Games Library
export const games = [
  // Action & Fighting
  { id: 1, title: 'FIFA 25', genre: 'Sports', platform: 'PS5', rating: 4.5, players: '1-4', cover: '⚽', popular: true },
  { id: 2, title: 'eFootball 2025', genre: 'Sports', platform: 'PS5', rating: 4.3, players: '1-4', cover: '⚽', popular: true },
  { id: 3, title: 'NBA 2K25', genre: 'Sports', platform: 'PS5', rating: 4.4, players: '1-4', cover: '🏀', popular: true },
  { id: 4, title: 'UFC 5', genre: 'Fighting', platform: 'PS5', rating: 4.3, players: '1-2', cover: '🥊', popular: false },
  { id: 5, title: 'Tekken 8', genre: 'Fighting', platform: 'PS5', rating: 4.8, players: '1-2', cover: '🥊', popular: true },
  { id: 6, title: 'Mortal Kombat 1', genre: 'Fighting', platform: 'PS5', rating: 4.5, players: '1-2', cover: '⚔️', popular: true },
  { id: 7, title: 'Street Fighter 6', genre: 'Fighting', platform: 'PS5', rating: 4.7, players: '1-2', cover: '🥊', popular: true },
  // Adventure & RPG
  { id: 8, title: 'God of War Ragnarök', genre: 'Action-RPG', platform: 'PS5', rating: 4.9, players: '1', cover: '⚡', popular: true },
  { id: 9, title: 'Spider-Man 2', genre: 'Action', platform: 'PS5', rating: 4.8, players: '1', cover: '🕷️', popular: true },
  { id: 10, title: 'Elden Ring', genre: 'RPG', platform: 'PS5', rating: 4.9, players: '1', cover: '🗡️', popular: true },
  { id: 11, title: 'Ghost of Tsushima', genre: 'Action-RPG', platform: 'PS5', rating: 4.8, players: '1', cover: '⛩️', popular: false },
  { id: 12, title: 'Horizon Forbidden West', genre: 'Action-RPG', platform: 'PS5', rating: 4.7, players: '1', cover: '🏹', popular: false },
  // Racing
  { id: 13, title: 'Gran Turismo 7', genre: 'Racing', platform: 'PS5', rating: 4.7, players: '1-2', cover: '🏎️', popular: true },
  { id: 14, title: 'Need for Speed Unbound', genre: 'Racing', platform: 'PS5', rating: 4.2, players: '1-2', cover: '🚗', popular: false },
  // Multiplayer
  { id: 15, title: 'It Takes Two', genre: 'Co-op', platform: 'PS5', rating: 4.9, players: '2', cover: '🎭', popular: true },
  { id: 16, title: 'Overcooked 2', genre: 'Co-op', platform: 'PS5', rating: 4.6, players: '1-4', cover: '👨‍🍳', popular: true },
  { id: 17, title: 'Sackboy: A Big Adventure', genre: 'Platformer', platform: 'PS5', rating: 4.5, players: '1-4', cover: '🧶', popular: false },
  { id: 18, title: 'Astro Bot', genre: 'Platformer', platform: 'PS5', rating: 4.9, players: '1', cover: '🤖', popular: true },
  // Horror
  { id: 19, title: 'Resident Evil 4 Remake', genre: 'Horror', platform: 'PS5', rating: 4.9, players: '1', cover: '🧟', popular: true },
  { id: 20, title: 'Alan Wake 2', genre: 'Horror', platform: 'PS5', rating: 4.7, players: '1', cover: '🔦', popular: false },
  { id: 21, title: 'Dead Space Remake', genre: 'Horror', platform: 'PS5', rating: 4.8, players: '1', cover: '👾', popular: false },
];

// Opening Hours
export const openingHours = {
  weekday: { open: '12:00', close: '00:00', label: 'Senin – Jumat' },
  weekend: { open: '10:00', close: '02:00', label: 'Sabtu – Minggu' },
};

// Time slots generator
export const generateTimeSlots = (date) => {
  const day = new Date(date).getDay();
  const isWeekend = day === 0 || day === 6;
  const startHour = isWeekend ? 10 : 12;
  const endHour = isWeekend ? 26 : 24; // 26 = 2AM next day

  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    const displayHour = h >= 24 ? h - 24 : h;
    const label = `${String(displayHour).padStart(2,'0')}:00`;
    slots.push({ value: `${String(h).padStart(2,'0')}:00`, label });
  }
  return slots;
};

// Mock bookings (initial state)
export const mockBookings = [
  { id: 'BK001', roomId: 'vip-1', date: new Date().toISOString().split('T')[0], startHour: 14, duration: 2, name: 'Dimas R.', status: 'confirmed' },
  { id: 'BK002', roomId: 'vip-3', date: new Date().toISOString().split('T')[0], startHour: 16, duration: 3, name: 'Andi S.', status: 'confirmed' },
  { id: 'BK003', roomId: 'reg-1', date: new Date().toISOString().split('T')[0], startHour: 13, duration: 2, name: 'Rizky P.', status: 'confirmed' },
  { id: 'BK004', roomId: 'vip-2', date: new Date().toISOString().split('T')[0], startHour: 19, duration: 2, name: 'Kevin L.', status: 'confirmed' },
];

export const genres = ['Semua', 'Sports', 'Fighting', 'Action', 'Action-RPG', 'RPG', 'Racing', 'Co-op', 'Horror', 'Platformer'];

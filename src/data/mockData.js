export const initialEvents = [
  {
    id: 'evt-1',
    title: 'Neo-Tokyo Synthwave Night',
    category: 'Music',
    description: 'Immerse yourself in neon lights and retro-futuristic beats. Featuring top synthwave artists, cyber-visuals, and an unforgettable immersive dance floor experience.',
    date: '2026-10-15',
    time: '20:00',
    location: 'Cyberdome Arena, Tokyo',
    price: 45,
    ticketsTotal: 500,
    ticketsLeft: 342,
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'evt-2',
    title: 'AI & Robotics Summit 2026',
    category: 'Tech',
    description: 'Explore the future of intelligence. Join industry leaders, researchers, and creators for keynote speeches, live robot demos, and networking sessions on next-gen neural networks.',
    date: '2026-11-12',
    time: '09:00',
    location: 'Silicon Innovation Center, San Francisco',
    price: 125,
    ticketsTotal: 300,
    ticketsLeft: 84,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'evt-3',
    title: 'Immersive Digital Art Expo',
    category: 'Art',
    description: 'Walk through dynamic canvas installations where your movements reshape the digital artwork around you. A breathtaking blend of code, light, and classical elements.',
    date: '2026-09-28',
    time: '11:00',
    location: 'Pixel House Gallery, New York',
    price: 30,
    ticketsTotal: 250,
    ticketsLeft: 120,
    image: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    id: 'evt-4',
    title: 'Culinary Artistry & Gastronomy',
    category: 'Food',
    description: 'A multi-sensory fine dining event featuring a curated 7-course tasting menu prepared by Michelin-starred chefs. Includes wine pairings and interactive flavor workshops.',
    date: '2026-12-05',
    time: '18:30',
    location: 'La Maison Royale, Paris',
    price: 190,
    ticketsTotal: 80,
    ticketsLeft: 14,
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    id: 'evt-5',
    title: 'Global Startup Pitch Night',
    category: 'Business',
    description: 'Watch 10 disruptive startups pitch to top-tier venture capitalists. Network with investors, founders, and tech talent. Complimentary drinks and appetizers included.',
    date: '2026-11-20',
    time: '17:00',
    location: 'Innovate Workspace, London',
    price: 0, // Free event
    ticketsTotal: 150,
    ticketsLeft: 45,
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    featured: false
  }
];

export const initialTransactions = [
  {
    id: 'tx-1001',
    eventId: 'evt-1',
    eventTitle: 'Neo-Tokyo Synthwave Night',
    buyerName: 'Hiroshi Tanaka',
    buyerEmail: 'tanaka@domain.com',
    ticketsPurchased: 2,
    amountPaid: 90,
    timestamp: '2026-06-05T14:23:00Z',
    status: 'Success'
  },
  {
    id: 'tx-1002',
    eventId: 'evt-2',
    eventTitle: 'AI & Robotics Summit 2026',
    buyerName: 'Elena Rostova',
    buyerEmail: 'elena@robotics.io',
    ticketsPurchased: 1,
    amountPaid: 125,
    timestamp: '2026-06-06T09:12:00Z',
    status: 'Success'
  },
  {
    id: 'tx-1003',
    eventId: 'evt-3',
    eventTitle: 'Immersive Digital Art Expo',
    buyerName: 'Marcus Aurelius',
    buyerEmail: 'marcus@philosophy.net',
    ticketsPurchased: 3,
    amountPaid: 90,
    timestamp: '2026-06-07T16:45:00Z',
    status: 'Success'
  },
  {
    id: 'tx-1004',
    eventId: 'evt-4',
    eventTitle: 'Culinary Artistry & Gastronomy',
    buyerName: 'Sophia Loren',
    buyerEmail: 'sophia@culinary.fr',
    ticketsPurchased: 1,
    amountPaid: 190,
    timestamp: '2026-06-08T11:02:00Z',
    status: 'Success'
  }
];

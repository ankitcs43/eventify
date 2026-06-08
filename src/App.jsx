import React, { useState, useContext, useEffect } from 'react';
import { EventProvider, EventContext } from './context/EventContext';
import { Navbar } from './components/Navbar';
import { EventCard } from './components/EventCard';
import { EventDetail } from './components/EventDetail';
import { PaymentModal } from './components/PaymentModal';
import { AdminDashboard } from './components/AdminDashboard';
import './styles/main.css';

const AppContent = () => {
  const { events, bookings, userRole } = useContext(EventContext);
  
  // Navigation & Workspace states
  const [currentTab, setCurrentTab] = useState('events'); // 'events', 'tickets', 'admin'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Modal states
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingQuantity, setBookingQuantity] = useState(1);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Auto switch tabs when user toggle roles
  useEffect(() => {
    if (userRole === 'admin') {
      setCurrentTab('admin');
    } else {
      setCurrentTab('events');
    }
  }, [userRole]);

  // Search and Filter Logic
  const filteredEvents = events.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          evt.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || evt.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenDetail = (event) => {
    setSelectedEvent(event);
  };

  const handleStartBooking = (qty) => {
    setBookingQuantity(qty);
    setShowPaymentModal(true);
  };

  const handleClosePayment = () => {
    setShowPaymentModal(false);
    setSelectedEvent(null); // Close details drawer too on completion
  };

  return (
    <div className="app-container">
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <main className="main-content">
        {currentTab === 'events' && (
          <div>
            {/* Hero Workspace */}
            <div className="hero">
              <h1 className="gradient-text">Discover Extraordinary Moments</h1>
              <p>Explore, claim, and coordinate events around the globe with premium ease.</p>
            </div>

            {/* Filter Bar */}
            <div className="filter-bar glass-panel">
              <div className="search-input-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search events, venues, or organizers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="filter-group">
                {['All', 'Music', 'Tech', 'Art', 'Food', 'Business'].map(cat => (
                  <button
                    key={cat}
                    className={`filter-tag ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Events Showcase */}
            {filteredEvents.length > 0 ? (
              <div className="events-grid">
                {filteredEvents.map(evt => (
                  <EventCard
                    key={evt.id}
                    event={evt}
                    onSelect={handleOpenDetail}
                  />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
                <h3>No events match your criteria.</h3>
                <p>Try refining your search terms or selecting another category.</p>
              </div>
            )}
          </div>
        )}

        {currentTab === 'tickets' && (
          <div className="bookings-section">
            <h2 className="text-glow-purple" style={{ fontSize: '2rem', marginBottom: '0.5rem', fontFamily: 'Outfit' }}>
              My Tickets
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Your purchased passes and credentials for upcoming events.
            </p>

            {bookings.length > 0 ? (
              <div className="bookings-grid">
                {bookings.map(bk => (
                  <div key={bk.id} className="ticket-pass">
                    <div className="ticket-pass-header">
                      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', width: '100%' }}>
                        <h4 style={{ textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', opacity: 0.8 }}>
                          VIP ACCESS PASS
                        </h4>
                        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', fontWeight: '700', fontFamily: 'monospace', color: '#a78bfa' }}>
                          #{bk.id.toUpperCase()}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.2rem', marginTop: '0.25rem', fontFamily: 'Outfit' }}>{bk.eventTitle}</h3>
                    </div>

                    <div className="ticket-pass-body">
                      <div className="ticket-pass-details">
                        <div>
                          <div className="detail-meta-label">Schedule</div>
                          <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                            {bk.eventDate} at {bk.eventTime}
                          </div>
                        </div>
                        <div>
                          <div className="detail-meta-label">Venue / Location</div>
                          <div style={{ fontSize: '0.85rem', fontWeight: '500' }}>{bk.eventLocation}</div>
                        </div>
                        <div>
                          <div className="detail-meta-label">Pass Count / Cost</div>
                          <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>
                            {bk.ticketsPurchased} Ticket(s) • {bk.amountPaid === 0 ? 'Free' : `$${bk.amountPaid}`}
                          </div>
                        </div>
                      </div>

                      <div className="ticket-pass-qr">
                        <svg width="70" height="70" viewBox="0 0 100 100">
                          <rect width="100" height="100" fill="white" />
                          <rect x="10" y="10" width="20" height="20" fill="black" />
                          <rect x="15" y="15" width="10" height="10" fill="white" />
                          <rect x="70" y="10" width="20" height="20" fill="black" />
                          <rect x="75" y="15" width="10" height="10" fill="white" />
                          <rect x="10" y="70" width="20" height="20" fill="black" />
                          <rect x="15" y="75" width="10" height="10" fill="white" />
                          <rect x="40" y="10" width="10" height="20" fill="black" />
                          <rect x="40" y="40" width="20" height="10" fill="black" />
                          <rect x="10" y="45" width="20" height="10" fill="black" />
                          <rect x="70" y="40" width="10" height="30" fill="black" />
                          <rect x="45" y="60" width="15" height="15" fill="black" />
                          <rect x="35" y="80" width="30" height="10" fill="black" />
                          <rect x="80" y="80" width="10" height="10" fill="black" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '6rem 1rem', color: 'var(--text-secondary)' }} className="glass-panel">
                <h3>You don't have any bookings yet.</h3>
                <p style={{ marginBottom: '1.5rem' }}>Browse our events and claim your tickets today!</p>
                <button className="btn btn-primary" onClick={() => setCurrentTab('events')}>
                  Browse Events
                </button>
              </div>
            )}
          </div>
        )}

        {currentTab === 'admin' && <AdminDashboard />}
      </main>

      {/* Detail Showcase Overlay */}
      {selectedEvent && !showPaymentModal && (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onBookNow={handleStartBooking}
        />
      )}

      {/* Payment Gateway Overlay */}
      {showPaymentModal && (
        <PaymentModal
          event={selectedEvent}
          quantity={bookingQuantity}
          onClose={handleClosePayment}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <EventProvider>
      <AppContent />
    </EventProvider>
  );
}

export default App;

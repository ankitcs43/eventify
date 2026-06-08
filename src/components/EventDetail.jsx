import React, { useState, useContext } from 'react';
import { EventContext } from '../context/EventContext';

export const EventDetail = ({ event, onClose, onBookNow }) => {
  const [quantity, setQuantity] = useState(1);
  const { bookTickets } = useContext(EventContext);
  const [successBooking, setSuccessBooking] = useState(null);

  if (!event) return null;

  const { title, category, description, date, time, location, price, ticketsLeft, image } = event;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const handleIncrement = () => {
    if (quantity < ticketsLeft) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleBook = () => {
    if (price === 0) {
      // Free booking: process immediately
      const res = bookTickets(event.id, quantity, 'Alex Rivers', 'alex@rivers.dev');
      if (res.success) {
        setSuccessBooking(res.booking);
      }
    } else {
      // Paid booking: open payment modal
      onBookNow(quantity);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        {successBooking ? (
          <div className="detail-body processing-screen">
            <div className="success-icon-wrapper">✓</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Tickets Booked!</h2>
            <p style={{ color: '#a1a1aa', marginBottom: '2rem' }}>
              Your order for <strong>{quantity}</strong> tickets to <strong>{title}</strong> is confirmed.
            </p>

            <div className="ticket-pass" style={{ maxWidth: '400px', width: '100%' }}>
              <div className="ticket-pass-header">
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px', opacity: 0.8 }}>
                  GUEST PASS • FREE ENTRY
                </h4>
                <h3 style={{ fontSize: '1.1rem', marginTop: '0.25rem' }}>{title}</h3>
              </div>
              <div className="ticket-pass-body">
                <div className="ticket-pass-details">
                  <div>
                    <div className="detail-meta-label">Date & Time</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{date} at {time}</div>
                  </div>
                  <div>
                    <div className="detail-meta-label">Location</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{location}</div>
                  </div>
                  <div>
                    <div className="detail-meta-label">Quantity</div>
                    <div style={{ fontSize: '0.85rem', fontWeight: '600' }}>{quantity} Pass(es)</div>
                  </div>
                </div>
                <div className="ticket-pass-qr">
                  {/* Simulated QR Code using CSS lines */}
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      background: 'repeating-linear-gradient(45deg, #18181b, #18181b 4px, #fff 4px, #fff 8px)',
                      border: '4px solid #18181b'
                    }}
                  />
                </div>
              </div>
            </div>

            <button className="btn btn-primary" style={{ marginTop: '2.5rem' }} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="detail-img-wrapper">
              <img src={image} alt={title} className="detail-img" />
            </div>

            <div className="detail-body">
              <div className="detail-header">
                <div>
                  <span
                    className="category-badge"
                    style={{
                      position: 'static',
                      display: 'inline-block',
                      marginBottom: '0.5rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    {category}
                  </span>
                  <h2 className="detail-title">{title}</h2>
                </div>
              </div>

              <div className="detail-meta-grid">
                <div className="detail-meta-item">
                  <div className="detail-meta-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <div className="detail-meta-label">Date</div>
                    <div className="detail-meta-val">{formattedDate}</div>
                  </div>
                </div>

                <div className="detail-meta-item">
                  <div className="detail-meta-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div className="detail-meta-label">Time</div>
                    <div className="detail-meta-val">{time}</div>
                  </div>
                </div>

                <div className="detail-meta-item">
                  <div className="detail-meta-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="detail-meta-label">Location</div>
                    <div className="detail-meta-val">{location}</div>
                  </div>
                </div>
              </div>

              <p className="detail-desc">{description}</p>

              <div className="detail-footer-booking">
                {ticketsLeft === 0 ? (
                  <div style={{ color: '#ef4444', fontWeight: '700', fontSize: '1.2rem' }}>
                    Sold Out
                  </div>
                ) : (
                  <>
                    <div className="ticket-selector">
                      <button
                        className="ticket-select-btn"
                        onClick={handleDecrement}
                        disabled={quantity <= 1}
                      >
                        -
                      </button>
                      <span className="ticket-count-display">{quantity}</span>
                      <button
                        className="ticket-select-btn"
                        onClick={handleIncrement}
                        disabled={quantity >= ticketsLeft}
                      >
                        +
                      </button>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                        ({ticketsLeft} left)
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                      <div className="detail-pricing-summary">
                        <span className="pricing-label">Total Price</span>
                        <span className="pricing-total">
                          {price === 0 ? 'Free' : `$${price * quantity}`}
                        </span>
                      </div>

                      <button className="btn btn-primary" onClick={handleBook}>
                        {price === 0 ? 'Claim Tickets' : 'Book Tickets'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

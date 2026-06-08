import React from 'react';

// Category color mappings
const CATEGORY_STYLES = {
  Music: { background: 'rgba(139, 92, 246, 0.25)', borderColor: '#8b5cf6', color: '#c084fc' },
  Tech: { background: 'rgba(6, 182, 212, 0.25)', borderColor: '#06b6d4', color: '#22d3ee' },
  Art: { background: 'rgba(236, 72, 153, 0.25)', borderColor: '#ec4899', color: '#f472b6' },
  Food: { background: 'rgba(16, 185, 129, 0.25)', borderColor: '#10b981', color: '#34d399' },
  Business: { background: 'rgba(234, 179, 8, 0.25)', borderColor: '#eab308', color: '#fde047' }
};

export const EventCard = ({ event, onSelect }) => {
  const { title, category, date, location, price, ticketsLeft, image } = event;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const catStyle = CATEGORY_STYLES[category] || { background: 'rgba(255, 255, 255, 0.15)', borderColor: '#fff', color: '#fff' };

  return (
    <div className="event-card glass-panel">
      <div className="event-card-img-wrapper">
        <img src={image} alt={title} className="event-card-img" />
        <span
          className="category-badge"
          style={{
            backgroundColor: catStyle.background,
            borderColor: catStyle.borderColor,
            color: catStyle.color
          }}
        >
          {category}
        </span>
      </div>

      <div className="event-card-content">
        <h3 className="event-card-title">{title}</h3>
        
        <div className="event-card-meta">
          <div className="meta-row">
            {/* Calendar SVG */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{formattedDate}</span>
          </div>

          <div className="meta-row">
            {/* Map Pin SVG */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{location}</span>
          </div>

          <div className="meta-row" style={{ marginTop: '0.25rem' }}>
            {ticketsLeft === 0 ? (
              <span style={{ color: '#ef4444', fontWeight: '600', fontSize: '0.8rem' }}>Sold Out</span>
            ) : ticketsLeft < 20 ? (
              <span style={{ color: '#f97316', fontWeight: '600', fontSize: '0.8rem' }}>
                Only {ticketsLeft} tickets left!
              </span>
            ) : (
              <span style={{ color: '#a1a1aa', fontSize: '0.8rem' }}>
                {ticketsLeft} tickets available
              </span>
            )}
          </div>
        </div>

        <div className="event-card-footer">
          <div className="event-card-price">
            {price === 0 ? <span className="price-free">Free</span> : `$${price}`}
          </div>
          <button className="btn btn-secondary mini-btn" onClick={() => onSelect(event)}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

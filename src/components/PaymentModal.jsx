import React, { useState, useContext } from 'react';
import { EventContext } from '../context/EventContext';

export const PaymentModal = ({ event, quantity, onClose }) => {
  const { bookTickets, currentUser } = useContext(EventContext);
  
  // State for credit card visualizer and form
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Validation and states
  const [errors, setErrors] = useState({});
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle -> processing -> success
  const [bookingResult, setBookingResult] = useState(null);

  if (!event) return null;

  const totalAmount = event.price * quantity;

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // digits only
    if (value.length > 16) value = value.slice(0, 16);
    
    // Add space formatting
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    setCardNumber(formatted);
    
    if (errors.cardNumber) {
      setErrors(prev => ({ ...prev, cardNumber: '' }));
    }
  };

  // Format Expiry Date (adds slash after 2 digits)
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);

    let formatted = value;
    if (value.length > 2) {
      formatted = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardExpiry(formatted);

    if (errors.cardExpiry) {
      setErrors(prev => ({ ...prev, cardExpiry: '' }));
    }
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 3) value = value.slice(0, 3);
    setCardCvv(value);

    if (errors.cardCvv) {
      setErrors(prev => ({ ...prev, cardCvv: '' }));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCardName(value);
    if (errors.cardName) {
      setErrors(prev => ({ ...prev, cardName: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    const digitsOnlyNumber = cardNumber.replace(/\s/g, '');
    if (digitsOnlyNumber.length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits.';
    }

    if (!cardName.trim()) {
      newErrors.cardName = 'Cardholder name is required.';
    }

    if (cardExpiry.length !== 5) {
      newErrors.cardExpiry = 'Expiry must be in MM/YY format.';
    } else {
      const [month, year] = cardExpiry.split('/').map(v => parseInt(v, 10));
      if (month < 1 || month > 12) {
        newErrors.cardExpiry = 'Invalid expiry month.';
      }
    }

    if (cardCvv.length !== 3) {
      newErrors.cardCvv = 'CVV must be 3 digits.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Start payment processing simulation
    setPaymentStatus('processing');

    setTimeout(() => {
      // Execute the context action to deduct ticket count and create records
      const res = bookTickets(event.id, quantity, cardName || currentUser.name, currentUser.email);
      if (res.success) {
        setPaymentStatus('success');
        setBookingResult(res.booking);
      } else {
        setPaymentStatus('idle');
        setErrors({ form: res.message });
      }
    }, 2000); // 2 second mock gateway load
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel payment-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        {paymentStatus === 'idle' && (
          <div className="detail-body">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>Secure Checkout</h2>
            
            {/* 3D Animated Card Visualizer */}
            <div className="card-visualizer-container">
              <div className={`credit-card-3d ${isFlipped ? 'flipped' : ''}`}>
                
                {/* Front Side */}
                <div className="card-side card-side-front">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="card-chip"></div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '800', fontFamily: 'Outfit', italic: 'true' }}>VISA</div>
                  </div>
                  <div className="card-number-display">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="card-holder-row">
                    <div style={{ flex: 1, marginRight: '1rem', overflow: 'hidden' }}>
                      <div className="card-meta-label">Card Holder</div>
                      <div className="card-meta-val">{cardName || 'YOUR NAME'}</div>
                    </div>
                    <div style={{ flexShrink: 0 }}>
                      <div className="card-meta-label">Expires</div>
                      <div className="card-meta-val">{cardExpiry || 'MM/YY'}</div>
                    </div>
                  </div>
                </div>

                {/* Back Side */}
                <div className="card-side card-side-back">
                  <div className="card-stripe"></div>
                  <div className="card-signature-area">
                    <div className="card-signature"></div>
                    <div>
                      <div className="card-meta-label" style={{ color: 'white' }}>CVV</div>
                      <div className="card-cvv-display">{cardCvv || '•••'}</div>
                    </div>
                  </div>
                  <div style={{ padding: '0 1.5rem', fontSize: '0.55rem', opacity: 0.5, textAlign: 'center' }}>
                    This card remains simulation-only property of Eventify. Do not enter actual bank cards.
                  </div>
                </div>

              </div>
            </div>

            {/* Error Message from backend logic */}
            {errors.form && (
              <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem', textAlign: 'center', fontWeight: '600' }}>
                {errors.form}
              </div>
            )}

            {/* Input Form */}
            <form className="payment-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Cardholder Name</label>
                <input
                  type="text"
                  className={`form-input ${errors.cardName ? 'error' : ''}`}
                  placeholder="e.g. Alex Rivers"
                  value={cardName}
                  onChange={handleNameChange}
                  onFocus={() => setIsFlipped(false)}
                />
                {errors.cardName && <span className="form-error-msg">{errors.cardName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input
                  type="text"
                  className={`form-input ${errors.cardNumber ? 'error' : ''}`}
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  onFocus={() => setIsFlipped(false)}
                />
                {errors.cardNumber && <span className="form-error-msg">{errors.cardNumber}</span>}
              </div>

              <div className="form-row">
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Expiration Date</label>
                  <input
                    type="text"
                    className={`form-input ${errors.cardExpiry ? 'error' : ''}`}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    onFocus={() => setIsFlipped(false)}
                  />
                  {errors.cardExpiry && <span className="form-error-msg">{errors.cardExpiry}</span>}
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">CVV Code</label>
                  <input
                    type="password"
                    className={`form-input ${errors.cardCvv ? 'error' : ''}`}
                    placeholder="•••"
                    value={cardCvv}
                    onChange={handleCvvChange}
                    onFocus={() => setIsFlipped(true)}
                    onBlur={() => setIsFlipped(false)}
                  />
                  {errors.cardCvv && <span className="form-error-msg">{errors.cardCvv}</span>}
                </div>
              </div>

              <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }} type="submit">
                Authorize & Pay ${totalAmount}
              </button>
            </form>
          </div>
        )}

        {paymentStatus === 'processing' && (
          <div className="detail-body processing-screen">
            <div className="spinner"></div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Processing Payment</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Connecting to secure payment gateway...</p>
          </div>
        )}

        {paymentStatus === 'success' && bookingResult && (
          <div className="detail-body processing-screen">
            <div className="success-icon-wrapper">✓</div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontFamily: 'Outfit' }}>Payment Success!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Your payment of <strong>${totalAmount}</strong> was successfully captured.
            </p>

            {/* Ticket Pass Receipt */}
            <div className="ticket-pass" style={{ width: '100%' }}>
              <div className="ticket-pass-header">
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', color: 'rgba(255,255,255,0.7)' }}>
                  VIP ENTRANCE TICKET
                </h4>
                <h3 style={{ fontSize: '1.2rem', marginTop: '0.25rem' }}>{event.title}</h3>
              </div>
              <div className="ticket-pass-body">
                <div className="ticket-pass-details">
                  <div>
                    <div className="detail-meta-label">Ticket ID</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {bookingResult.id.toUpperCase()}
                    </div>
                  </div>
                  <div>
                    <div className="detail-meta-label">Date & Time</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '500' }}>
                      {event.date} at {event.time}
                    </div>
                  </div>
                  <div>
                    <div className="detail-meta-label">Owner / Quantity</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '500' }}>
                      {bookingResult.ticketsPurchased} × {cardName || currentUser.name}
                    </div>
                  </div>
                </div>
                
                <div className="ticket-pass-qr">
                  {/* Beautiful custom inline SVG for simulated QR code */}
                  <svg width="70" height="70" viewBox="0 0 100 100">
                    <rect width="100" height="100" fill="white" />
                    {/* Corners */}
                    <rect x="10" y="10" width="20" height="20" fill="black" />
                    <rect x="15" y="15" width="10" height="10" fill="white" />
                    <rect x="70" y="10" width="20" height="20" fill="black" />
                    <rect x="75" y="15" width="10" height="10" fill="white" />
                    <rect x="10" y="70" width="20" height="20" fill="black" />
                    <rect x="15" y="75" width="10" height="10" fill="white" />
                    {/* Random patterns */}
                    <rect x="40" y="10" width="10" height="20" fill="black" />
                    <rect x="40" y="40" width="20" height="10" fill="black" />
                    <rect x="10" y="45" width="20" height="10" fill="black" />
                    <rect x="70" y="40" width="10" height="30" fill="black" />
                    <rect x="45" y="60" width="15" height="15" fill="black" />
                    <rect x="35" y="80" width="30" height="10" fill="black" />
                    <rect x="80" y="80" width="10" height="10" fill="black" />
                    <rect x="55" y="20" width="10" height="10" fill="black" />
                  </svg>
                </div>
              </div>
            </div>

            <button className="btn btn-primary" style={{ marginTop: '2rem', width: '100%' }} onClick={onClose}>
              Return to Browse
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

import React, { useState, useContext } from 'react';
import { EventContext } from '../context/EventContext';
import { CustomChart } from './CustomChart';
import { AdminEventForm } from './AdminEventForm';

export const AdminDashboard = () => {
  const { events, transactions, addEvent, updateEvent, deleteEvent } = useContext(EventContext);
  
  const [activeTab, setActiveTab] = useState('events'); // 'events' or 'transactions'
  const [showForm, setShowForm] = useState(false);
  const [eventToEdit, setEventToEdit] = useState(null);

  // Compute Statistics
  const totalRevenue = transactions.reduce((sum, tx) => sum + tx.amountPaid, 0);
  const totalTicketsSold = transactions.reduce((sum, tx) => sum + tx.ticketsPurchased, 0);
  const activeEventsCount = events.length;
  const avgTicketPrice = activeEventsCount > 0 
    ? Math.round(events.reduce((sum, e) => sum + e.price, 0) / activeEventsCount)
    : 0;

  const handleCreateSubmit = (data) => {
    addEvent(data);
    setShowForm(false);
  };

  const handleEditSubmit = (data) => {
    if (eventToEdit) {
      updateEvent(eventToEdit.id, data);
      setEventToEdit(null);
      setShowForm(false);
    }
  };

  const handleStartEdit = (evt) => {
    setEventToEdit(evt);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setEventToEdit(null);
    setShowForm(false);
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2.2rem', fontFamily: 'Outfit' }}>Admin Workspace</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track catalog metrics, sales volumes, and design schedules.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          {/* Plus Sign */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create Event
        </button>
      </div>

      {/* Analytics Dashboard Grid */}
      <div className="admin-stats-grid">
        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper purple-glow-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div className="stat-data">
            <span className="stat-value">${totalRevenue}</span>
            <span className="stat-label">Total Revenue</span>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper pink-glow-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7.5 8H2V21h15V16" />
              <path d="M22 3h-8v8h8V3z" />
            </svg>
          </div>
          <div className="stat-data">
            <span className="stat-value">{totalTicketsSold}</span>
            <span className="stat-label">Tickets Booked</span>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper cyan-glow-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div className="stat-data">
            <span className="stat-value">{activeEventsCount}</span>
            <span className="stat-label">Active Events</span>
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-icon-wrapper emerald-glow-bg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
          </div>
          <div className="stat-data">
            <span className="stat-value">${avgTicketPrice}</span>
            <span className="stat-label">Avg Ticket Price</span>
          </div>
        </div>
      </div>

      {/* Visual Workspace for SVG Charts */}
      <div className="admin-visuals">
        <div className="chart-card glass-panel">
          <div className="chart-title">
            <span style={{ fontWeight: '700', fontFamily: 'Outfit' }}>Revenue Trends</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Daily Gross Accumulation</span>
          </div>
          <CustomChart type="line" data={transactions} />
        </div>

        <div className="chart-card glass-panel">
          <div className="chart-title">
            <span style={{ fontWeight: '700', fontFamily: 'Outfit' }}>Category Share</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sales Volume distribution</span>
          </div>
          <CustomChart type="donut" data={transactions} />
        </div>
      </div>

      {/* Dashboard Tables Tab Container */}
      <div className="admin-tab-container glass-panel" style={{ padding: '1.5rem' }}>
        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Manage Catalog ({events.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            Transaction History ({transactions.length})
          </button>
        </div>

        {activeTab === 'events' ? (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Event details</th>
                  <th>Category</th>
                  <th>Schedule</th>
                  <th>Price</th>
                  <th>Stock Levels</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(evt => {
                  const ticketsSold = evt.ticketsTotal - evt.ticketsLeft;
                  const ratio = evt.ticketsTotal > 0 ? (ticketsSold / evt.ticketsTotal) * 100 : 0;
                  
                  return (
                    <tr key={evt.id}>
                      <td>
                        <div className="admin-table-title-cell">
                          <img src={evt.image} alt="" className="admin-table-img" />
                          <div>
                            <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{evt.title}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{evt.location}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{
                          background: 'rgba(255,255,255,0.05)',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)'
                        }}>
                          {evt.category}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontWeight: '500' }}>{evt.date}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{evt.time}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: '700' }}>
                          {evt.price === 0 ? <span style={{ color: 'var(--accent-emerald)' }}>Free</span> : `$${evt.price}`}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '120px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                            <span>{ticketsSold} sold</span>
                            <span>{evt.ticketsLeft} left</span>
                          </div>
                          {/* Progress Line */}
                          <div style={{ background: 'rgba(255,255,255,0.05)', height: '4px', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{
                              background: ratio > 90 ? 'var(--accent-pink)' : 'var(--accent-purple)',
                              width: `${ratio}%`,
                              height: '100%'
                            }} />
                          </div>
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <div className="admin-table-actions" style={{ justifyContent: 'center' }}>
                          <button
                            className="btn btn-secondary mini-btn"
                            onClick={() => handleStartEdit(evt)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger mini-btn"
                            onClick={() => deleteEvent(evt.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Buyer</th>
                  <th>Event Title</th>
                  <th>Tickets</th>
                  <th>Amount</th>
                  <th>Timestamp</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => (
                  <tr key={tx.id}>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontWeight: '600', color: 'var(--text-muted)' }}>
                        {tx.id.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: '500', color: 'var(--text-primary)' }}>{tx.buyerName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.buyerEmail}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: '500' }}>{tx.eventTitle}</div>
                    </td>
                    <td>
                      <span style={{ fontWeight: '600' }}>{tx.ticketsPurchased}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>${tx.amountPaid}</span>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.8rem' }}>{new Date(tx.timestamp).toLocaleDateString()}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td>
                      <span style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        color: 'var(--accent-emerald)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <AdminEventForm
          eventToEdit={eventToEdit}
          onSubmit={eventToEdit ? handleEditSubmit : handleCreateSubmit}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};

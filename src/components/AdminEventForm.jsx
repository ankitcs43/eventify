import React, { useState, useEffect } from 'react';

// Preset sample banner image selections
const PRESET_BANNERS = [
  { label: 'Festival / Lights', url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80' },
  { label: 'Technology / Robots', url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Art / Color Canvas', url: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?auto=format&fit=crop&w=800&q=80' },
  { label: 'Catering / Fine Dining', url: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80' },
  { label: 'Business / Conference', url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80' },
  { label: 'Concert / Crowd Stage', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80' }
];

export const AdminEventForm = ({ eventToEdit, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Music',
    description: '',
    date: '',
    time: '',
    location: '',
    price: '',
    ticketsTotal: '',
    image: PRESET_BANNERS[0].url,
    featured: false
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (eventToEdit) {
      setFormData({
        title: eventToEdit.title || '',
        category: eventToEdit.category || 'Music',
        description: eventToEdit.description || '',
        date: eventToEdit.date || '',
        time: eventToEdit.time || '',
        location: eventToEdit.location || '',
        price: eventToEdit.price !== undefined ? eventToEdit.price : '',
        ticketsTotal: eventToEdit.ticketsTotal || '',
        image: eventToEdit.image || PRESET_BANNERS[0].url,
        featured: !!eventToEdit.featured
      });
    }
  }, [eventToEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBannerSelect = (url) => {
    setFormData(prev => ({ ...prev, image: url }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Event title is required.';
    if (!formData.description.trim()) newErrors.description = 'Description is required.';
    if (!formData.date) newErrors.date = 'Date is required.';
    if (!formData.time) newErrors.time = 'Time is required.';
    if (!formData.location.trim()) newErrors.location = 'Location is required.';
    
    if (formData.price === '' || isNaN(formData.price) || parseFloat(formData.price) < 0) {
      newErrors.price = 'Price must be a valid positive number (or 0 for free).';
    }
    
    if (!formData.ticketsTotal || isNaN(formData.ticketsTotal) || parseInt(formData.ticketsTotal, 10) <= 0) {
      newErrors.ticketsTotal = 'Total tickets must be a positive integer.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel form-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <div className="detail-body">
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>
            {eventToEdit ? 'Edit Event Details' : 'Create New Event'}
          </h2>

          <form className="payment-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Event Title</label>
              <input
                type="text"
                name="title"
                className={`form-input ${errors.title ? 'error' : ''}`}
                placeholder="e.g. Synthwave Festival"
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && <span className="form-error-msg">{errors.title}</span>}
            </div>

            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Category</label>
                <select
                  name="category"
                  className="form-input"
                  value={formData.category}
                  onChange={handleChange}
                  style={{ background: '#1c1c1f' }}
                >
                  <option value="Music">Music</option>
                  <option value="Tech">Tech</option>
                  <option value="Art">Art</option>
                  <option value="Food">Food</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <div style={{ display: 'flex', height: '100%', alignItems: 'center', paddingTop: '1.5rem' }}>
                  <label className="form-toggle-switch">
                    <span className="form-label">Featured Event</span>
                    <label className="switch">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleChange}
                      />
                      <span className="slider"></span>
                    </label>
                  </label>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  name="date"
                  className={`form-input ${errors.date ? 'error' : ''}`}
                  value={formData.date}
                  onChange={handleChange}
                />
                {errors.date && <span className="form-error-msg">{errors.date}</span>}
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Time</label>
                <input
                  type="time"
                  name="time"
                  className={`form-input ${errors.time ? 'error' : ''}`}
                  value={formData.time}
                  onChange={handleChange}
                />
                {errors.time && <span className="form-error-msg">{errors.time}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Location / Venue</label>
              <input
                type="text"
                name="location"
                className={`form-input ${errors.location ? 'error' : ''}`}
                placeholder="e.g. Cyberdome Arena, Tokyo"
                value={formData.location}
                onChange={handleChange}
              />
              {errors.location && <span className="form-error-msg">{errors.location}</span>}
            </div>

            <div className="form-row">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Ticket Price ($)</label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  className={`form-input ${errors.price ? 'error' : ''}`}
                  placeholder="0 for Free"
                  value={formData.price}
                  onChange={handleChange}
                />
                {errors.price && <span className="form-error-msg">{errors.price}</span>}
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Total Ticket Stock</label>
                <input
                  type="number"
                  name="ticketsTotal"
                  className={`form-input ${errors.ticketsTotal ? 'error' : ''}`}
                  placeholder="e.g. 250"
                  value={formData.ticketsTotal}
                  onChange={handleChange}
                />
                {errors.ticketsTotal && <span className="form-error-msg">{errors.ticketsTotal}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Event Banner Image</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {PRESET_BANNERS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="btn btn-secondary mini-btn"
                    style={{
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${preset.url})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      border: formData.image === preset.url ? '2px solid var(--accent-purple)' : '1px solid var(--glass-border)',
                      height: '45px',
                      fontSize: '0.65rem',
                      fontWeight: '700'
                    }}
                    onClick={() => handleBannerSelect(preset.url)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <input
                type="text"
                name="image"
                className="form-input"
                placeholder="Or paste custom image URL..."
                value={formData.image}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                rows="4"
                className={`form-input ${errors.description ? 'error' : ''}`}
                placeholder="Give a detailed overview of what participants can expect..."
                value={formData.description}
                onChange={handleChange}
                style={{ resize: 'none', fontFamily: 'inherit' }}
              />
              {errors.description && <span className="form-error-msg">{errors.description}</span>}
            </div>

            <div className="form-row" style={{ marginTop: '1rem' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} type="button" onClick={onClose}>
                Cancel
              </button>
              <button className="btn btn-primary" style={{ flex: 1 }} type="submit">
                {eventToEdit ? 'Save Changes' : 'Publish Event'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

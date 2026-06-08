import React, { useContext } from 'react';
import { EventContext } from '../context/EventContext';

export const Navbar = ({ currentTab, setCurrentTab }) => {
  const { userRole, toggleRole } = useContext(EventContext);

  const handleLogoClick = () => {
    setCurrentTab(userRole === 'admin' ? 'admin' : 'events');
  };

  return (
    <header className="navbar">
      <div className="logo" onClick={handleLogoClick}>
        <span>Eventify</span>
        <span className="logo-dot"></span>
      </div>

      <nav className="nav-links">
        {userRole === 'user' ? (
          <>
            <button
              className={`nav-btn ${currentTab === 'events' ? 'active' : ''}`}
              onClick={() => setCurrentTab('events')}
            >
              Explore Events
            </button>
            <button
              className={`nav-btn ${currentTab === 'tickets' ? 'active' : ''}`}
              onClick={() => setCurrentTab('tickets')}
            >
              My Tickets
            </button>
          </>
        ) : (
          <button
            className={`nav-btn ${currentTab === 'admin' ? 'active' : ''}`}
            onClick={() => setCurrentTab('admin')}
          >
            Dashboard
          </button>
        )}

        <button className="role-switch-btn" onClick={toggleRole}>
          {/* Simple Swapper SVG */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 3h5v5" />
            <path d="M4 20L21 3" />
            <path d="M21 16v5h-5" />
            <path d="M4 4l17 17" />
          </svg>
          {userRole === 'admin' ? 'Admin Mode' : 'User Mode'}
        </button>
      </nav>
    </header>
  );
};

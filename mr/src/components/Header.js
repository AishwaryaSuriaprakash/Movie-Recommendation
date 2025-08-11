import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header hotstar-header">
      <div className="container">
        <div className="header-content">
          <div className="logo hotstar-logo">
            <span className="mobot-logo-text">mobot</span>
          </div>
          <div className="user-section">
            <span className="user-icon" title="Profile">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M16 20v-2a4 4 0 0 0-8 0v2"/></svg>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 
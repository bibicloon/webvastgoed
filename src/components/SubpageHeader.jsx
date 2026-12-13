import React from 'react';
import '../styles/subpages.css';

/**
 * Clean left-aligned editorial header shared across subpages.
 */
export default function SubpageHeader({ title, lead, children }) {
  return (
    <header className="sp-header">
      <div className="container">
        <div className="sp-header-inner">
          <h1 className="sp-title">{title}</h1>
          {lead && <p className="sp-lead">{lead}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}

import React from 'react';
import '../styles/subpages.css';

/**
 * Clean left-aligned editorial header shared across subpages,
 * with optional full-bleed architectural backdrop and directional dark scrim.
 */
export default function SubpageHeader({
  title,
  lead,
  image,
  imagePosition = 'center center',
  children,
}) {
  if (image) {
    return (
      <header className="sp-header sp-header--visual">
        <div
          className="sp-header-bg"
          data-parallax="0.14"
          aria-hidden="true"
          style={{
            backgroundImage: `url('${image}')`,
            backgroundPosition: imagePosition,
          }}
        />
        <div className="sp-header-scrim" aria-hidden="true" />
        <div className="container sp-header-content">
          <div className="sp-header-inner">
            <h1 className="sp-title">{title}</h1>
            {lead && <p className="sp-lead">{lead}</p>}
            {children}
          </div>
        </div>
      </header>
    );
  }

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

import React, { useId, useState } from 'react';
import '../styles/subpages.css';

/**
 * Accessible FAQ accordion using smooth grid-template-rows animation,
 * rotating plus/minus indicator, and subtle gold accent hairline.
 */
export default function SmoothFaqList({ items, defaultOpenIndex = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const baseId = useId();

  return (
    <div className="sp-faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const btnId = `${baseId}-btn-${idx}`;

        return (
          <div key={item.question} className="sp-faq-item">
            <button
              id={btnId}
              type="button"
              className="sp-faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <span className="sp-faq-plus" aria-hidden="true" />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`sp-faq-panel ${isOpen ? 'is-open' : ''}`}
            >
              <div className="sp-faq-panel-inner">
                <p className="sp-faq-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

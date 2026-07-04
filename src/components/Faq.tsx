import { useState, type CSSProperties } from 'react';
import { faqs } from '../data/site';

const cardStyle: CSSProperties = {
  borderRadius: 14,
  border: '1px solid rgba(255,255,255,0.08)',
  background: 'rgba(255,255,255,0.025)',
  overflow: 'hidden',
};

const buttonStyle: CSSProperties = {
  all: 'unset',
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  width: '100%',
  padding: '20px 24px',
  cursor: 'pointer',
  fontFamily: 'Sora, sans-serif',
  fontWeight: 600,
  fontSize: 16,
  color: '#f0ebf9',
};

const answerStyle = {
  margin: 0,
  padding: '0 24px 22px',
  fontSize: 15,
  lineHeight: 1.65,
  color: '#a89fc0',
  textWrap: 'pretty',
} as CSSProperties;

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} style={cardStyle}>
            <button
              type="button"
              className="pn-hover-white"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              style={buttonStyle}
            >
              <span>{f.q}</span>
              <span
                aria-hidden="true"
                style={{
                  flexShrink: 0,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 400,
                  color: '#cdb6ff',
                  transition: 'transform 0.25s ease',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                +
              </span>
            </button>
            <div
              style={{
                display: 'grid',
                gridTemplateRows: isOpen ? '1fr' : '0fr',
                transition: 'grid-template-rows 0.3s cubic-bezier(0.2, 0.7, 0.2, 1)',
              }}
            >
              <div style={{ overflow: 'hidden' }}>
                <p style={answerStyle}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

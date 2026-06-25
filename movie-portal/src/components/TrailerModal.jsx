import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function TrailerModal({ videoKey, title, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="trailer-backdrop" onClick={onClose}>
      <div className="trailer-modal" onClick={(e) => e.stopPropagation()}>
        <div className="trailer-modal-header">
          <h3 className="trailer-modal-title">{title}</h3>
          <button className="trailer-close-btn" onClick={onClose} aria-label="Close trailer">
            <X size={20} />
          </button>
        </div>
        <div className="trailer-iframe-wrapper">
          <iframe
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
            title={`${title} Trailer`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            frameBorder="0"
            className="trailer-iframe"
          />
        </div>
      </div>
    </div>
  );
}

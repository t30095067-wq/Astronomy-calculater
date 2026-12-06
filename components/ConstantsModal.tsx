'use client';

import { useEffect } from 'react';

export interface ConstEntry {
  sym: string;
  name: string;
  value: string;
}

export default function ConstantsModal({
  constants,
  onClose,
}: {
  constants: ConstEntry[];
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Physical constants">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Physical constants</h2>
        <p className="sub">Built into the calculator’s computations — handy for homework and exams.</p>
        <div className="const-grid">
          {constants.map((c) => (
            <div className="const" key={c.sym}>
              <div className="cs">{c.sym}</div>
              <div className="cn">{c.name}</div>
              <div className="cv">{c.value}</div>
            </div>
          ))}
        </div>
        <button className="modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

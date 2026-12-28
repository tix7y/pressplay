import React, { useEffect, useRef, useState } from "react";
import { hapticForPress } from "../../lib/motion.js";
export function BottomSheet({ open, onClose, title, children }) {
  const [dragY, setDragY] = useState(0);
  const startY = useRef(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = event => { if (event.key === "Escape") onClose?.(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);
  if (!open) return null;
  const finish = () => {
    if (dragY > 100) { hapticForPress("sheet-close"); onClose?.(); }
    setDragY(0);
    startY.current = null;
  };
  return <div className="sheet-backdrop" role="presentation" onClick={onClose}>
    <section className="bottom-sheet" role="dialog" aria-modal="true" aria-label={title} onClick={event => event.stopPropagation()} style={{ transform: `translateY(${dragY}px)` }} onTouchStart={event => { startY.current = event.touches[0].clientY; }} onTouchMove={event => { if (startY.current !== null) setDragY(Math.max(0, event.touches[0].clientY - startY.current)); }} onTouchEnd={finish}>
      <div className="bottom-sheet__handle" aria-hidden="true" />
      <header className="bottom-sheet__header"><h2>{title}</h2><button type="button" className="icon-button" aria-label="Close" onClick={onClose}>×</button></header>
      <div className="bottom-sheet__content">{children}</div>
    </section>
  </div>;
}

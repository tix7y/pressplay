import React, { useEffect, useRef, useState } from "react";
import { getStaggerDelay, hapticForPress } from "../../lib/motion.js";

export function PressSurface({ as: Element = "button", children, onClick, className = "", haptic = false, ...props }) {
  const [pressed, setPressed] = useState(false);
  const pointer = useRef(false);
  const release = () => { pointer.current = false; setPressed(false); };
  return <Element className={`press-surface ${pressed ? "is-pressed" : ""} ${className}`.trim()} onPointerDown={event => { if (event.pointerType !== "mouse" || event.button === 0) { pointer.current = true; setPressed(true); } }} onPointerUp={release} onPointerCancel={release} onPointerLeave={release} onClick={event => { if (haptic) hapticForPress(className || "press-surface"); onClick?.(event); }} {...props}>{children}</Element>;
}

export function ScreenTransition({ children, transitionKey }) {
  const [visible, setVisible] = useState(true);
  const previous = useRef(transitionKey);
  useEffect(() => {
    if (previous.current === transitionKey) return;
    previous.current = transitionKey;
    setVisible(false);
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, [transitionKey]);
  return <div className={`screen-transition ${visible ? "is-visible" : ""}`} key={String(transitionKey)}>{children}</div>;
}

export function SharedTabIndicator({ left, width }) {
  return <span className="shared-tab-indicator" aria-hidden="true" style={{ transform: `translateX(${left}px)`, width }} />;
}

export function RevealGroup({ children, className = "", step = 32, limit = 6 }) {
  return <div className={`reveal-group ${className}`.trim()}>{React.Children.map(children, (child, index) => <div className="reveal-item" style={{ "--reveal-delay": `${getStaggerDelay(index, step, limit)}ms` }}>{child}</div>)}</div>;
}

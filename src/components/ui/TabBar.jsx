import React, { useEffect, useRef, useState } from "react";
import { SharedTabIndicator } from "./MotionPrimitives.jsx";
import { hapticForTabChange } from "../../lib/motion.js";
export function TabBar({ tabs, value, onChange, label = "Sections" }) {
  const refs = useRef(new Map());
  const [rect, setRect] = useState({ left: 0, width: 0 });
  useEffect(() => {
    const node = refs.current.get(value);
    if (!node) return;
    setRect({ left: node.offsetLeft, width: node.offsetWidth });
  }, [value, tabs]);
  return <nav className="tab-bar" aria-label={label}>
    {tabs.map(tab => <button key={tab.id} ref={node => node && refs.current.set(tab.id, node)} type="button" className={`tab-bar__tab ${value === tab.id ? "is-active" : ""}`} aria-current={value === tab.id ? "page" : undefined} onClick={() => { if (value !== tab.id) { hapticForTabChange(tab.id); onChange(tab.id); } }}>{tab.label}</button>)}
    <SharedTabIndicator left={rect.left} width={rect.width} />
  </nav>;
}

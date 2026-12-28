import React from "react";
import { PressSurface } from "./MotionPrimitives.jsx";
export function ListItem({ title, description, trailing, onClick, className = "" }) {
  const content = <><span className="list-item__copy"><strong>{title}</strong>{description && <small>{description}</small>}</span>{trailing && <span className="list-item__trailing">{trailing}</span>}</>;
  return onClick ? <PressSurface className={`list-item ${className}`.trim()} onClick={onClick}>{content}</PressSurface> : <div className={`list-item ${className}`.trim()}>{content}</div>;
}

import React from "react";
import { Card } from "./Card.jsx";
export function MetricTile({ label, value, detail }) {
  return <Card className="metric-tile"><span className="metric-tile__label">{label}</span><strong className="metric metric-tile__value">{value}</strong>{detail && <span className="metric-tile__detail">{detail}</span>}</Card>;
}

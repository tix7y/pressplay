import React from "react";
import { PressSurface } from "./MotionPrimitives.jsx";

export function Button({ children, variant = "primary", className = "", type = "button", ...props }) {
  return <PressSurface as="button" type={type} className={`ui-button ui-button--${variant} ${className}`.trim()} {...props}>{children}</PressSurface>;
}

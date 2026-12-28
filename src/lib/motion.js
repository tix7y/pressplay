import { hapticImpact, hapticSelection, hapticNotification } from "./telegram.js";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function getStaggerDelay(index, step = 32, limit = 6) {
  if (reducedMotion() || !Number.isFinite(index) || index < 0) return 0;
  return Math.min(Math.floor(index), limit - 1) * step;
}

export function motionDuration(milliseconds) {
  return reducedMotion() ? 1 : Math.max(0, milliseconds);
}

const lastHapticAt = new Map();
export function semanticHaptic(kind = "selection", key = kind, cooldown = 90) {
  const now = Date.now();
  const previous = lastHapticAt.get(key) ?? 0;
  if (now - previous < cooldown) return false;
  lastHapticAt.set(key, now);
  if (kind === "confirm") hapticNotification("success");
  else if (kind === "impact") hapticImpact("soft");
  else hapticSelection();
  return true;
}

export function hapticForTabChange(tabId) {
  return semanticHaptic("selection", `tab:${tabId}`, 120);
}

export function hapticForConfirmation(actionId = "confirm") {
  return semanticHaptic("confirm", actionId, 500);
}

export function hapticForPress(actionId = "press") {
  return semanticHaptic("impact", actionId, 160);
}

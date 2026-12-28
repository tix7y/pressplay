const noop = () => {};

function createMockTelegram() {
  const params = new URLSearchParams(window.location.search);
  const theme = params.get("theme") === "light" ? "light" : "dark";
  const mock = {
    platform: "browser",
    colorScheme: theme,
    isExpanded: true,
    viewportHeight: window.innerHeight,
    viewportStableHeight: window.innerHeight,
    initData: "",
    initDataUnsafe: {},
    themeParams: {},
    ready: noop,
    expand: noop,
    close: noop,
    enableClosingConfirmation: noop,
    disableClosingConfirmation: noop,
    setHeaderColor: noop,
    setBackgroundColor: noop,
    setBottomBarColor: noop,
    HapticFeedback: {
      impactOccurred: (style) => console.info("[mock haptic] impact", style),
      notificationOccurred: (type) => console.info("[mock haptic] notification", type),
      selectionChanged: () => console.info("[mock haptic] selection")
    },
    BackButton: { show: noop, hide: noop, onClick: noop, offClick: noop },
    MainButton: { show: noop, hide: noop, setText: noop, onClick: noop, offClick: noop },
    openTelegramLink: noop,
    openLink: noop
  };
  return mock;
}

export function getTelegramWebApp() {
  if (typeof window === "undefined") return null;
  return window.Telegram?.WebApp ?? (import.meta.env.DEV ? createMockTelegram() : null);
}

export function telegramReady() {
  const webApp = getTelegramWebApp();
  webApp?.ready?.();
  webApp?.expand?.();
  return webApp;
}

export function hapticImpact(style = "light") {
  const webApp = getTelegramWebApp();
  if (!webApp) return false;
  webApp.HapticFeedback?.impactOccurred?.(style);
  return true;
}

export function hapticSelection() {
  const webApp = getTelegramWebApp();
  if (!webApp) return false;
  webApp.HapticFeedback?.selectionChanged?.();
  return true;
}

export function hapticNotification(type = "success") {
  const webApp = getTelegramWebApp();
  if (!webApp) return false;
  webApp.HapticFeedback?.notificationOccurred?.(type);
  return true;
}

export function getSafeAreaInsets() {
  if (typeof window === "undefined") return { top: 0, bottom: 0, left: 0, right: 0 };
  const style = getComputedStyle(document.documentElement);
  const read = (name) => Number.parseFloat(style.getPropertyValue(name)) || 0;
  return { top: read("--safe-top"), bottom: read("--safe-bottom"), left: 0, right: 0 };
}

export function supportsTelegramStars() {
  const webApp = getTelegramWebApp();
  return Boolean(webApp?.openInvoice);
}

export function openTelegramInvoice(url, callback) {
  const webApp = getTelegramWebApp();
  if (!webApp?.openInvoice || typeof url !== "string" || !url) return false;
  webApp.openInvoice(url, callback);
  return true;
}

export function isTelegramEnvironment() {
  return Boolean(typeof window !== "undefined" && window.Telegram?.WebApp);
}

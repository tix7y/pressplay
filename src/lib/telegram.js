const noop = () => {};

function createMockTelegram() {
  const params = new URLSearchParams(window.location.search);
  return {
    platform:"browser", colorScheme:params.get("theme")==="light"?"light":"dark",
    isExpanded:true, viewportHeight:window.innerHeight, viewportStableHeight:window.innerHeight,
    initData:"", initDataUnsafe:{}, themeParams:{}, ready:noop, expand:noop, close:noop,
    setHeaderColor:noop, setBackgroundColor:noop,
    HapticFeedback:{
      impactOccurred:style=>console.info("[mock haptic] impact",style),
      notificationOccurred:type=>console.info("[mock haptic] notification",type),
      selectionChanged:()=>console.info("[mock haptic] selection")
    },
    BackButton:{show:noop,hide:noop,onClick:noop,offClick:noop},
    openTelegramLink:noop, openLink:noop
  };
}

export function getTelegramWebApp() {
  if(typeof window==="undefined")return null;
  return window.Telegram?.WebApp ?? (import.meta.env.DEV?createMockTelegram():null);
}

function syncSafeArea(webApp) {
  if(typeof document==="undefined")return;
  const safe=webApp?.safeAreaInset||{};
  const content=webApp?.contentSafeAreaInset||{};
  const root=document.documentElement;
  root.style.setProperty("--safe-top",`${Math.max(safe.top||0,content.top||0)}px`);
  root.style.setProperty("--safe-bottom",`${Math.max(safe.bottom||0,content.bottom||0)}px`);
  root.style.setProperty("--safe-left",`${Math.max(safe.left||0,content.left||0)}px`);
  root.style.setProperty("--safe-right",`${Math.max(safe.right||0,content.right||0)}px`);
}

export function telegramReady() {
  const webApp=getTelegramWebApp();
  webApp?.ready?.(); webApp?.expand?.();
  const background=getComputedStyle(document.documentElement).getPropertyValue("--bg-canvas").trim();
  if(background){webApp?.setHeaderColor?.(background);webApp?.setBackgroundColor?.(background);}
  syncSafeArea(webApp);
  webApp?.onEvent?.("safeAreaChanged",()=>syncSafeArea(webApp));
  webApp?.onEvent?.("contentSafeAreaChanged",()=>syncSafeArea(webApp));
  return webApp;
}

export function hapticImpact(style="light") {
  const webApp=getTelegramWebApp(); if(!webApp)return false;
  webApp.HapticFeedback?.impactOccurred?.(style); return true;
}
export function hapticSelection() {
  const webApp=getTelegramWebApp(); if(!webApp)return false;
  webApp.HapticFeedback?.selectionChanged?.(); return true;
}
export function hapticNotification(type="success") {
  const webApp=getTelegramWebApp(); if(!webApp)return false;
  webApp.HapticFeedback?.notificationOccurred?.(type); return true;
}
export function getSafeAreaInsets() {
  if(typeof window==="undefined")return {top:0,bottom:0,left:0,right:0};
  const style=getComputedStyle(document.documentElement);
  const read=name=>Number.parseFloat(style.getPropertyValue(name))||0;
  return {top:read("--safe-top"),bottom:read("--safe-bottom"),left:read("--safe-left"),right:read("--safe-right")};
}
export function isTelegramEnvironment() {
  return Boolean(typeof window!=="undefined"&&window.Telegram?.WebApp);
}

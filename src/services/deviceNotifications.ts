let permissionRequested = false;
const recentNotifMap = new Map<string, number>();

export function playNotificationTone() {
  if (typeof window === "undefined") return;
  try {
    const audio = new Audio("/sounds/kiloneed_drop.wav");
    audio.volume = 0.85;
    audio.play().catch(() => {});
  } catch {
    // ignore autoplay restriction
  }
}

export async function initDeviceNotifications(_onTapRoute?: (route: string) => void) {
  if (typeof window !== "undefined" && "Notification" in window && !permissionRequested) {
    permissionRequested = true;
    if (Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }
}

export async function showDeviceNotification(opts: {
  id?: number;
  title: string;
  body: string;
  route?: string;
}) {
  const dedupeKey = `${opts.title}::${opts.body}`;
  const now = Date.now();
  const prevAt = recentNotifMap.get(dedupeKey);
  if (prevAt && now - prevAt < 8000) {
    return;
  }
  recentNotifMap.set(dedupeKey, now);

  playNotificationTone();

  const notifId = opts.id || Math.floor(now % 2147483000);
  const route = opts.route || "/messages";

  if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
    try {
      const n = new Notification(opts.title, {
        body: opts.body,
        icon: "/logo.png",
        tag: `kn-${notifId}`,
      });
      n.onclick = () => {
        window.focus();
        if (route) window.location.href = route;
        n.close();
      };
    } catch {
      // ignore
    }
  }
}

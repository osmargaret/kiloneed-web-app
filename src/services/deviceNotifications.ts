let permissionRequested = false;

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
  const notifId = opts.id || Math.floor(Date.now() % 2147483000);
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

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch {}

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Sistema Central EAS",
      {
        body: data.body || "Tenes una nueva solicitud.",
        vibrate: [200, 100, 200],
        tag: "solicitud-eas"
      }
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(self.registration.scope)
  );
});

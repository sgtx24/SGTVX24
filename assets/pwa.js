(() => {
  const OFFLINE_PAGE = "/SGTVX24/offline.html";
  const isOfflinePage = location.pathname.endsWith("/offline.html");
  function enforceConnection() {
    if (!navigator.onLine && !isOfflinePage) location.replace(OFFLINE_PAGE);
  }
  enforceConnection();
  window.addEventListener("offline", enforceConnection);
  window.addEventListener("online", () => { if (isOfflinePage) location.replace("/SGTVX24/"); });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/SGTVX24/sw.js", { scope: "/SGTVX24/" })
        .catch(error => console.warn("SGTVX24 offline support:", error));
    });
  }

  let installPrompt = null;
  const installButton = document.getElementById("install-app");
  if (!installButton) return;

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", async () => {
    if (!installPrompt) {
      alert("Android: fur menu-ga browser-ka (⋮), kadib dooro 'Install app' ama 'Add to Home screen'.");
      return;
    }
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    installButton.hidden = true;
  });
})();
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const validConfig = firebaseConfig.apiKey.startsWith("AIza") &&
  !firebaseConfig.projectId.includes("YOUR_");

let hasBoundInitial = false;

if (validConfig) {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  onSnapshot(doc(db, "siteContent", "published"), (snap) => {
    if (!snap.exists()) return;
    const data = snap.data();
    if (typeof data.html === "string" && data.html.trim()) {
      const main = document.querySelector("main");
      if (main) {
        main.innerHTML = data.html;
        if (!hasBoundInitial && typeof window.bindPageInteractions === "function") {
          window.bindPageInteractions();
          hasBoundInitial = true;
        }
      }
    }
    if (data.theme && typeof data.theme === "object") {
      const root = document.documentElement;
      for (const [key, value] of Object.entries(data.theme)) {
        if (/^--[a-z0-9-]+$/.test(key) && typeof value === "string") {
          root.style.setProperty(key, value);
        }
      }
    }
  }, (err) => console.warn("Live content sync:", err.message));
}

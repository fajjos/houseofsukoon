"use client";
import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("sukoon:lighting", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("sukoon:lighting", callback);
    window.removeEventListener("storage", callback);
  };
}
export default function LightSwitch() {
  const evening = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "evening",
    () => false,
  );
  return (
    <button
      className="light-switch"
      role="switch"
      aria-checked={evening}
      aria-label="Evening lighting"
      title={evening ? "Turn the lights on" : "Turn the lights off"}
      onClick={() => {
        const theme = evening ? "day" : "evening";
        document.documentElement.dataset.theme = theme;
        try {
          localStorage.setItem("sukoon-lighting", theme);
        } catch {}
        window.dispatchEvent(new Event("sukoon:lighting"));
      }}
    >
      <span className="switch-plate" aria-hidden="true">
        <span className="switch-rocker">
          <i />
        </span>
      </span>
      <span className="switch-label">Lights {evening ? "on" : "off"}</span>
    </button>
  );
}

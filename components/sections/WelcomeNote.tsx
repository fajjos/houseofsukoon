"use client";
import { useState } from "react";
import Wordmark from "@/components/ui/Wordmark";
export default function WelcomeNote() {
  const [turned, setTurned] = useState(false);
  return (
    <button
      className={`welcome-note ${turned ? "note-turned" : ""}`}
      onClick={() => setTurned((v) => !v)}
      aria-expanded={turned}
      title={turned ? "Turn the welcome note over" : "Read our welcome note"}
    >
      <span className="note-kicker">A NOTE FOR YOU</span>
      <span className="note-message">
        {turned
          ? "A quiet corner, a cup of tea, a place to put your feet up. That’s our idea of a warm welcome."
          : "Wherever you’re coming from, we’re glad you’re here."}
      </span>
      <Wordmark variant="tag" />
      <span className="note-turn">
        {turned ? "turn back" : "a little word from us"} ↗
      </span>
    </button>
  );
}

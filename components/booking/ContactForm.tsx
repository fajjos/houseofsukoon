"use client";
import { useState, useSyncExternalStore } from "react";
import { validateEnquiry, localToday } from "@/lib/enquiry";
import { ArrowUpRight } from "lucide-react";
import { brand, whatsappUrl } from "@/lib/config";
import { properties } from "@/data/properties";
const subscribe = () => () => {};
export default function ContactForm() {
  const [error, setError] = useState("");
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        const data = new FormData(e.currentTarget);
        if (!String(data.get("name")).trim()) {
          setError("Please enter your name.");
          return;
        }
        const arrival = String(data.get("arrival")),
          departure = String(data.get("departure"));
        const validation = validateEnquiry(
          String(data.get("contact")),
          arrival,
          departure,
          localToday(),
        );
        if (validation) {
          setError(validation);
          return;
        }
        if (!brand.whatsapp) {
          setError(
            "Enquiries are not open yet. Our contact details will be shared here soon. Your message has not been sent.",
          );
          return;
        }
        const message = `Hello House of Sukoon!\nName: ${data.get("name")}\nContact: ${data.get("contact")}\nHome: ${data.get("property")}\nDates: ${arrival || "Flexible"} to ${departure || "Flexible"}\n${data.get("message")}`;
        window.open(whatsappUrl("", message), "_blank", "noopener,noreferrer");
      }}
    >
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="A name we can call you"
          />
        </label>
        <label>
          Phone or email
          <input
            name="contact"
            autoComplete="email"
            required
            minLength={5}
            maxLength={150}
            placeholder="How can we reach you?"
          />
        </label>
      </div>
      <label>
        A home in mind?
        <select name="property">
          <option>Help me find my Sukoon</option>
          {properties.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          Check-in
          <input type="date" name="arrival" min={localToday()} />
        </label>
        <label>
          Check-out
          <input type="date" name="departure" min={localToday()} />
        </label>
      </div>
      <label>
        A little about your stay
        <textarea
          name="message"
          maxLength={2000}
          rows={3}
          placeholder="Who’s coming? What brings you to Lucknow?"
        />
      </label>
      <p className="fine">
        {brand.whatsapp
          ? "Continue to WhatsApp to review and send your enquiry."
          : "We’re preparing to welcome you. WhatsApp enquiries will open soon."}
      </p>
      <noscript>
        <p className="fine">
          This form prepares a WhatsApp message and needs JavaScript. Use our
          configured email or WhatsApp links to get in touch.
        </p>
      </noscript>
      <button className="button dark" type="submit" disabled={!hydrated}>
        Let’s start a conversation <ArrowUpRight size={18} />
      </button>
      <p role="status" className="form-error">
        {error}
      </p>
    </form>
  );
}

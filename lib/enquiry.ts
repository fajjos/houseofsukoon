export function validateEnquiry(
  contact: string,
  arrival: string,
  departure: string,
  today: string,
): string | null {
  const value = contact.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validPhone =
    /^\+?[\d\s().-]{7,22}$/.test(value) && value.replace(/\D/g, "").length >= 7;
  if (!validEmail && !validPhone)
    return "Please enter a valid email address or phone number.";
  if (arrival && arrival < today) return "Check-in cannot be in the past.";
  if (departure && !arrival) return "Please choose a check-in date first.";
  if (arrival && departure && departure <= arrival)
    return "Check-out must be after check-in.";
  return null;
}

export function localToday(): string {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

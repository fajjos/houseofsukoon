export const brand = {
  name: "House of Sukoon",
  urdu: "سکون",
  location: "Lucknow, India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
};
export function whatsappUrl(name: string, message?: string) {
  return `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message || `Hello House of Sukoon, I would like to enquire about ${name}.`)}`;
}

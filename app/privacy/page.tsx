import Link from "next/link";
export const metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <main id="main" className="legal section-pad">
      <span className="eyebrow">HOUSE OF SUKOON</span>
      <h1>Your privacy.</h1>
      <p>
        This demonstration website does not submit your enquiry to a server.
        When configured, the enquiry form creates a WhatsApp message for you to
        review and send. WhatsApp processes information under its own privacy
        policy.
      </p>
      <h2>Information on your device</h2>
      <p>
        We use sessionStorage to remember that you have entered through our
        welcome door during your browsing session. This preference ends with
        your session. No analytics or advertising cookies are installed by this
        application.
      </p>
      <h2>Enquiries</h2>
      <p>
        Share only the information needed to discuss your stay. Do not include
        payment information or identity documents in this form. The final
        business privacy and retention details must be published before bookings
        launch.
      </p>
      <Link className="text-link" href="/#contact">
        Contact House of Sukoon &#8599;
      </Link>
    </main>
  );
}

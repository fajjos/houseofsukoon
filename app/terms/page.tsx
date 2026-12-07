import Link from "next/link";
export const metadata = { title: "Terms", alternates: { canonical: "/terms" } };
export default function Terms() {
  return (
    <main id="main" className="legal section-pad">
      <span className="eyebrow">HOUSE OF SUKOON</span>
      <h1>A few things to know.</h1>
      <p>
        This website currently showcases demonstration home concepts. All
        imagery is illustrative. No property availability, address, price,
        amenity or reservation is promised by a demonstration listing.
      </p>
      <h2>Reservations</h2>
      <p>
        Bookings are not open. When a verified Airbnb link is added,
        reservations will be made on that platform under the listing’s published
        terms, rates and cancellation policy. An enquiry does not create a
        confirmed reservation.
      </p>
      <h2>Before your stay</h2>
      <p>
        Verified property details, check-in times, house rules and applicable
        business terms will be published before reservations are accepted.
      </p>
      <Link className="text-link" href="/#contact">
        Ask us a question &#8599;
      </Link>
    </main>
  );
}

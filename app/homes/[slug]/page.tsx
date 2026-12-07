import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import Gallery from "@/components/gallery/Gallery";
import Booking from "@/components/booking/Booking";
export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = properties.find((p) => p.slug === slug);
  return p
    ? {
        title: p.name,
        description: `${p.shortDescription} ${p.demonstration ? "A demonstration home concept in" : "A home in"} ${p.location}. ${p.status === "Coming Soon" ? "Coming soon." : ""}`,
        alternates: { canonical: `/homes/${p.slug}` },
        openGraph: { images: [p.livingRoomImages[0] || p.exteriorImage] },
      }
    : { title: "Home not found" };
}
export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = properties.find((p) => p.slug === slug);
  if (!p) notFound();
  const facts = [
    p.apartmentType,
    p.bedrooms ? `${p.bedrooms} bedroom${p.bedrooms > 1 ? "s" : ""}` : null,
    p.maxGuests ? `Up to ${p.maxGuests} guests` : null,
  ].filter(Boolean);
  return (
    <main id="main" className="property-page">
      <Link className="guide-back" href="/#homes">
        <span>←</span> Back to our homes
      </Link>
      <section className="property-hero">
        <div
          className="property-hero-media"
          style={{ viewTransitionName: `home-${p.slug}` }}
        >
          <Image
            src={p.livingRoomImages[0] || p.exteriorImage}
            alt={`${p.name}${p.demonstration ? " — illustrative interior inspiration" : ", living room"}`}
            fill
            preload
            sizes="(max-width:560px) 85vh, 100vw"
          />
          {p.demonstration && (
            <span className="guide-demo">
              Demonstration home · illustrative photograph
            </span>
          )}
        </div>
        <div className="guide-title page-gutter">
          <h1>{p.name}</h1>
          <div className="guide-location">
            <p>{p.location}</p>
            {facts.length > 0 && <p>{facts.join(" · ")}</p>}
          </div>
          <span className="eyebrow">
            {p.status.toUpperCase()}
            {p.demonstration ? " / CONCEPT HOME" : ""}
          </span>
        </div>
      </section>
      <section className="property-about page-gutter">
        <div>
          <span className="chapter">YOUR HOUSE GUIDE / 01</span>
          <h2>{p.shortDescription}</h2>
          <p>{p.description}</p>
          {p.nightlyPrice !== null && (
            <p>
              From{" "}
              {new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
              }).format(p.nightlyPrice)}{" "}
              per night.
            </p>
          )}
        </div>
        <Booking property={p} />
      </section>
      <section id="photos" className="gallery-section page-gutter">
        <span className="chapter">02 / A LITTLE LOOK AROUND</span>
        <div className="gallery-heading">
          <h2>
            Room by <em>room.</em>
          </h2>
          {p.demonstration ? (
            <p className="fine">
              An illustrative mood for a future home. These photographs show
              different interiors, not an actual House of Sukoon property.
            </p>
          ) : (
            <p className="fine">
              Select a photograph to look a little closer. Swipe or use the
              arrow keys to explore.
            </p>
          )}
        </div>
        <Gallery rooms={p.rooms} demonstration={p.demonstration} />
      </section>
      <section className="house-guide page-gutter">
        <div className="guide-chapter">
          <span className="chapter">03 / EVERYDAY COMFORTS</span>
          <h2>What you’ll find inside.</h2>
          {p.amenities.length > 0 ? (
            <ul className="amenities">
              {p.amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          ) : (
            <p>
              We’re still bringing this home together. Verified amenities will
              be shared before bookings open.
            </p>
          )}
        </div>
        <div className="guide-chapter location-postcard">
          <span className="chapter">04 / WHERE YOU’LL BE</span>
          <h2>A little of the neighbourhood.</h2>
          {p.address && <p>{p.address}</p>}
          {p.nearbyAttractions.length > 0 ? (
            <ul>
              {p.nearbyAttractions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          ) : (
            <p>
              Our neighbourhood guide is on its way. We’ll share the precise
              location, favourite local spots and verified distances when this
              home is ready.
            </p>
          )}
          {p.mapsUrl && (
            <a
              href={p.mapsUrl}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Find us on the map <span>↗</span>
            </a>
          )}
        </div>
        <div className="guide-chapter">
          <span className="chapter">05 / BEFORE YOU ARRIVE</span>
          <h2>A few things to know.</h2>
          <dl className="house-times">
            <div>
              <dt>CHECK-IN</dt>
              <dd>{p.checkIn || "To be confirmed"}</dd>
            </div>
            <div>
              <dt>CHECK-OUT</dt>
              <dd>{p.checkOut || "To be confirmed"}</dd>
            </div>
          </dl>
          <h3>Living here, for a little while.</h3>
          {p.houseRules.length > 0 ? (
            <ul>
              {p.houseRules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p>
              House rules will be published before reservations are accepted.
            </p>
          )}
          {p.reviews.length > 0 && (
            <>
              <h3>Notes from our guests.</h3>
              {p.reviews.map((r) => (
                <blockquote key={r.name}>
                  <p>{r.text}</p>
                  <cite>{r.name}</cite>
                </blockquote>
              ))}
            </>
          )}
        </div>
        <div className="guide-chapter">
          <span className="chapter">06 / MAKE YOURSELF AT HOME</span>
          <h2>Shall we save you a place?</h2>
          <Booking property={p} />
        </div>
      </section>
      <Booking property={p} sticky />
    </main>
  );
}

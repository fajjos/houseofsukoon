import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="legal section-pad">
      <span className="eyebrow">A SMALL DETOUR</span>
      <h1>Let’s find your way home.</h1>
      <p>This door doesn’t lead anywhere just yet.</p>
      <Link className="button dark" href="/">
        Back to House of Sukoon &#8599;
      </Link>
    </main>
  );
}

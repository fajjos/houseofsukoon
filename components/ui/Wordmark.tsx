export default function Wordmark({
  variant = "nav",
}: {
  variant?: "nav" | "door" | "tag" | "footer";
}) {
  return (
    <span
      className={`wordmark wordmark--${variant}`}
      role="img"
      aria-label="House of سکون — House of Sukoon"
    >
      <span className="wordmark-english" aria-hidden="true">
        House of
      </span>{" "}
      <span className="wordmark-urdu" lang="ur" dir="rtl" aria-hidden="true">
        سکون
      </span>
    </span>
  );
}

export default function BrassKey({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`brass-key ${className}`}
      viewBox="0 0 90 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M28 16H81V21H75V27H69V21H61V24H55V16"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="16" r="12" stroke="currentColor" strokeWidth="3" />
      <circle cx="15" cy="16" r="5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

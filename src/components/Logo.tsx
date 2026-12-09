export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="20" rx="16" ry="6.2" />
      <ellipse cx="20" cy="20" rx="16" ry="6.2" transform="rotate(60 20 20)" />
      <ellipse cx="20" cy="20" rx="16" ry="6.2" transform="rotate(120 20 20)" />
      <circle cx="20" cy="20" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

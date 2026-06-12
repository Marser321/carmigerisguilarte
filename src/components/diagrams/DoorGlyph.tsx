export function DoorGlyph({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`door-glyph${className ? ` ${className}` : ''}`}
      viewBox="0 0 22 34"
      focusable="false"
      aria-hidden="true"
    >
      <path d="M1 33 V12 Q1 1 11 1 Q21 1 21 12 V33" />
    </svg>
  );
}

export default DoorGlyph;

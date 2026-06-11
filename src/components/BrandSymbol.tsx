interface BrandSymbolProps {
  className?: string;
  variant?: 'header' | 'transition' | 'portal';
}

export function BrandSymbol({ className = '', variant = 'header' }: BrandSymbolProps) {
  return (
    <span
      className={`brand-symbol brand-symbol-${variant}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 72 72" focusable="false">
        <circle className="brand-symbol-orbit" cx="36" cy="36" r="31" />
        <path
          className="brand-symbol-door brand-symbol-door-left"
          d="M14.5 56V34.5C14.5 26.2 20.2 18.9 28 16.9V56H14.5Z"
        />
        <path
          className="brand-symbol-door brand-symbol-door-center"
          d="M28 56V27.5C28 18.7 36 12.2 36 12.2C36 12.2 44 18.7 44 27.5V56H28Z"
        />
        <path
          className="brand-symbol-door brand-symbol-door-right"
          d="M44 56V16.9C51.8 18.9 57.5 26.2 57.5 34.5V56H44Z"
        />
        <path className="brand-symbol-path" d="M20.5 56C23.9 47 29.1 42.5 36 42.5C42.9 42.5 48.1 47 51.5 56" />
        <circle className="brand-symbol-core" cx="36" cy="42.5" r="2.9" />
      </svg>
    </span>
  );
}

export default BrandSymbol;

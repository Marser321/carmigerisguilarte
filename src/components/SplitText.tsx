import { Fragment, useMemo, type ElementType } from 'react';

interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /**
   * mask: palabras que suben desde una máscara (animado en el useGSAP principal vía [data-split-mask])
   * scrub: palabras simples para iluminar con scroll (animado por el componente dueño vía [data-split-scrub])
   */
  variant?: 'mask' | 'scrub';
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function SplitText({
  text,
  as: Tag = 'span',
  className,
  id,
  variant = 'mask',
}: SplitTextProps) {
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  if (prefersReducedMotion()) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  const splitAttr =
    variant === 'mask' ? { 'data-split-mask': '' } : { 'data-split-scrub': '' };

  return (
    <Tag
      id={id}
      className={`${className ?? ''} split-heading`.trim()}
      aria-label={text}
      {...splitAttr}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="split-word" aria-hidden="true">
            <span className="split-word-inner">{word}</span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

import type { JSX, ReactNode } from 'react';
import './flash-card.css';

/**
 * One study card that flips. Controlled: the page owns `flipped` and draws its own buttons below.
 * Both faces sit in one grid cell, so the card keeps the taller face's height; the hidden face is inert.
 */
export function FlashCard({ front, back, flipped, onFlip, label, className }: {
  front: ReactNode;
  back: ReactNode;
  flipped: boolean;
  onFlip?: () => void;
  /** Small counter line on top, for example «۳ از ۱۰». */
  label?: ReactNode;
  className?: string;
}): JSX.Element {
  const cls = ['fc', className ?? ''].filter(Boolean).join(' ');
  const body = (
    <>
      {label != null ? <span className="fc-label">{label}</span> : null}
      <span className="fc-stage">
        <span className="fc-inner">
          <span className="fc-face" data-side="front" aria-hidden={flipped ? true : undefined} inert={flipped}>
            {front}
          </span>
          <span className="fc-face" data-side="back" aria-hidden={!flipped ? true : undefined} inert={!flipped}>
            {back}
          </span>
        </span>
      </span>
    </>
  );

  if (!onFlip) {
    return <div className={cls} data-flipped={flipped || undefined}>{body}</div>;
  }
  return (
    <button type="button" className={cls} data-flipped={flipped || undefined} aria-pressed={flipped} onClick={onFlip}>
      {body}
    </button>
  );
}

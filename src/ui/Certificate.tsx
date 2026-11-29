import type { JSX, ReactNode } from 'react';
import './certificate.css';

/**
 * The printable certificate sheet: landscape (about 1.414:1), centred composition on the panel surface.
 * Brand, heading, a very large name, one line, then date and code with a square cover at the end side.
 * The inner frame is a double inset line drawn with two outline rings, never with borders.
 */
export function Certificate({ heading, name, line, date, code, brand, cover, className }: {
  /** «گواهی پایان دوره» */
  heading: ReactNode;
  name: ReactNode;
  line: ReactNode;
  date: ReactNode;
  code: ReactNode;
  brand: ReactNode;
  cover?: { src: string; srcSet?: string; alt: string };
  className?: string;
}): JSX.Element {
  return (
    <div className={['crt', className ?? ''].filter(Boolean).join(' ')}>
      <div className="crt-brand">{brand}</div>
      <div className="crt-core">
        <p className="crt-heading">{heading}</p>
        <p className="crt-name">{name}</p>
        <p className="crt-line">{line}</p>
      </div>
      <div className="crt-foot">
        <div className="crt-meta">
          <span className="crt-date">{date}</span>
          <bdi className="crt-code" dir="ltr">{code}</bdi>
        </div>
        {cover ? <img className="crt-cover" src={cover.src} srcSet={cover.srcSet} alt={cover.alt} /> : null}
      </div>
    </div>
  );
}

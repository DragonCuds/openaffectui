import type { CSSProperties, ElementType } from 'react';
import { Headphones } from 'lucide-react';
import { Chip } from './Chip';
import './book-card.css';

/**
 * A course shown as a real standing book: a flat 2:3 front cover on a small 3D book with a spine
 * and a page block. Hover (or keyboard focus) turns it toward the reader and opens the cover a
 * little; touch screens show it slightly open. The spine sits on the start side (right in RTL).
 * `book` is the flat front cover only, no background. `tint` colours the stage behind the book.
 */
export function BookCard({ href, prefetch, book, title, host, episodes, duration, badge, caption, tint, as: Link = 'a' }: {
  href?: string;
  book: string;
  title: string;
  host: string;
  episodes: number;
  duration: string;
  badge?: string;
  caption?: string;
  tint?: string;
  as?: ElementType;
  prefetch?: boolean;
}) {
  const Card = href ? Link : 'div';
  const count = `${episodes.toLocaleString('fa-IR')} قسمت`;
  return (
    <Card className="book-card" href={href} prefetch={prefetch} style={{ '--book-img': `url("${book}")`, ...(tint ? { '--book-tint': tint } : {}) } as CSSProperties}>
      <span className="book-card-stage">
        <span className="book-card-book" aria-hidden="true">
          <span className="book-card-back" />
          <span className="book-card-pages" />
          <span className="book-card-spine" />
          <span className="book-card-leaf">
            <span className="book-card-play"><Headphones size={14} /></span>
          </span>
          <span className="book-card-cover">
            <img src={book} alt="" width={320} height={480} loading="lazy" />
          </span>
        </span>
        <span className="book-card-floor" aria-hidden="true" />
        {badge && <Chip className="book-card-badge">{badge}</Chip>}
      </span>
      <span className="book-card-title" title={title}><bdi>{title}</bdi></span>
      <span className="book-card-host">{host}</span>
      <span className="book-card-meta">{caption ?? `${count} · ${duration}`}</span>
    </Card>
  );
}

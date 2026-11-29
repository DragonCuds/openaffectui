import type { JSX, ReactNode } from 'react';
import './quiz-question.css';

/**
 * One multiple-choice question: a fieldset with a legend, then native radio inputs in full-width rows.
 * Controlled by the page (`value` is the chosen index, or null). One `name` per question keeps arrow keys working.
 */
export function QuizQuestion({ name, label, text, options, value, onChange, disabled, className }: {
  /** Radio group name; keep it unique on the page. */
  name: string;
  /** Small line in the legend, for example «سؤال ۳ از ۱۵». */
  label: ReactNode;
  text: ReactNode;
  options: ReactNode[];
  value: number | null;
  onChange: (index: number) => void;
  disabled?: boolean;
  className?: string;
}): JSX.Element {
  const cls = ['qq', className ?? ''].filter(Boolean).join(' ');
  return (
    <fieldset className={cls} disabled={disabled}>
      <legend className="qq-legend">{label}</legend>
      <p className="qq-text">{text}</p>
      <div className="qq-options">
        {options.map((option, i) => (
          <label key={i} className="qq-row" data-checked={value === i || undefined}>
            <input
              className="qq-radio" type="radio" name={name} value={i}
              checked={value === i} onChange={() => onChange(i)}
            />
            <span className="qq-opt">{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

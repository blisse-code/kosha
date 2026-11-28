// TextField: a visible label, hint and error wired with aria-describedby; never a placeholder as the label.
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import './text-field.css';

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, hint, error, id, ...rest }, ref) {
  const auto = useId();
  const inputId = id || auto;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className="ks-field" data-invalid={error ? '' : undefined}>
      <label className="ks-field__label" htmlFor={inputId}>{label}</label>
      {hint && <p className="ks-field__hint" id={hintId}>{hint}</p>}
      {error && <p className="ks-field__error" id={errorId}><span aria-hidden="true">!</span> {error}</p>}
      <input ref={ref} id={inputId} className="ks-field__input" aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined} {...rest} />
    </div>
  );
});

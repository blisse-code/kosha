// Button: native <button>, variants as props, every value from tokens.css (ds tokens --format css).
// While loading it stays focusable (aria-disabled) but ignores activation, so a payment cannot be sent twice.
import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import './button.css';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** One primary per view. */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'secondary', size = 'md', loading = false, icon, children, disabled, type = 'button', onClick, ...rest }, ref,
) {
  const handle = (e: MouseEvent<HTMLButtonElement>) => {
    if (loading) { e.preventDefault(); return; }
    onClick?.(e);
  };
  return (
    <button ref={ref} type={type} className={`ks-button ks-button--${variant} ks-button--${size}`} disabled={disabled}
      aria-disabled={loading || undefined} aria-busy={loading || undefined} onClick={handle} {...rest}>
      {loading ? <span className="ks-button__spinner" aria-hidden="true" /> : icon ? <span className="ks-button__icon" aria-hidden="true">{icon}</span> : null}
      <span className="ks-button__label">{children}</span>
    </button>
  );
});

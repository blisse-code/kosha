// A Framer code component built on the same tokens. Add tokens.css (ds tokens --format css) to the site's custom code
// (Site Settings, then Custom Code, in a <style> tag) so the CSS custom properties below resolve, light and dark.
import { addPropertyControls, ControlType } from 'framer';
import { useState } from 'react';

type Props = { label: string; variant: 'primary' | 'secondary'; size: 'sm' | 'md' | 'lg'; disabled: boolean; onClick?: () => void };

export default function Button({ label, variant, size, disabled, onClick }: Props) {
  const [focusVisible, setFocusVisible] = useState(false);
  const primary = variant === 'primary';
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      onFocus={(e) => setFocusVisible(e.currentTarget.matches(':focus-visible'))} onBlur={() => setFocusVisible(false)}
      style={{
        minHeight: `var(--button-height-${size})`, paddingInline: 'var(--button-padding-x)', borderRadius: 'var(--button-radius)',
        background: disabled ? 'var(--color-surface)' : primary ? 'var(--button-primary-background)' : 'var(--button-secondary-background)',
        color: disabled ? 'var(--color-muted)' : primary ? 'var(--button-primary-foreground)' : 'var(--button-secondary-foreground)',
        border: `var(--border-width-thin) solid ${primary ? 'transparent' : 'var(--button-secondary-border)'}`,
        fontFamily: 'var(--button-label-font-family)', fontSize: 'var(--button-label-font-size)', fontWeight: 'var(--button-label-font-weight)' as any,
        outline: focusVisible ? 'var(--focus-width) solid var(--focus-color)' : 'none', outlineOffset: 'var(--focus-offset)',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}>{label}</button>
  );
}

addPropertyControls(Button, {
  label: { type: ControlType.String, defaultValue: 'Save changes' },
  variant: { type: ControlType.Enum, options: ['primary', 'secondary'], defaultValue: 'primary' },
  size: { type: ControlType.Enum, options: ['sm', 'md', 'lg'], defaultValue: 'md' },
  disabled: { type: ControlType.Boolean, defaultValue: false },
  onClick: { type: ControlType.EventHandler },
});

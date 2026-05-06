// React Component Template — use this as the base for all React output
// Copy and adapt for each component. Import your design tokens from '../../../references/tokens.js'

export default function {{COMPONENT_NAME}}({ className = '', ...props }) {
  // Token imports (create /references/tokens.js with your design tokens as CSS vars)
  // import tokens from '../../../references/tokens.js';

  return (
    <div className={`{{COMPONENT_NAME}} ${className}`} {...props}>
      {{SLOT_CONTENT}}
    </div>
  );
}

// ─── Usage ────────────────────────────────────────────────────────────────────
// import {{COMPONENT_NAME}} from './{{COMPONENT_NAME}}';
// <{{COMPONENT_NAME}} className="my-custom-class" />

// ─── Design tokens (export from references/tokens.js) ────────────────────────
export const tokens = {
  colors: {
    primary:   '#6366F1',
    secondary: '#F59E0B',
    accent:    '#10B981',
    bg:        '#FFFFFF',
    surface:   '#F9FAFB',
    border:    '#E5E7EB',
    text:      '#111827',
    textMuted: '#6B7280',
    success:   '#10B981',
    error:     '#EF4444',
    warning:   '#F59E0B',
  },
  spacing: {
    1: '0.25rem', 2: '0.5rem', 3: '0.75rem', 4: '1rem',
    6: '1.5rem',  8: '2rem',   12: '3rem',  16: '4rem',
  },
  radius: {
    sm:   '0.25rem',
    md:   '0.5rem',
    lg:   '0.75rem',
    xl:   '1rem',
    full: '9999px',
  },
  shadow: {
    sm: '0 1px 3px rgba(0,0,0,0.1)',
    md: '0 4px 6px rgba(0,0,0,0.1)',
    lg: '0 10px 15px rgba(0,0,0,0.1)',
  }
};
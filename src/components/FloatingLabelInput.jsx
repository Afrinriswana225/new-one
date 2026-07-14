import { useId, useState } from 'react'

// Glassmorphic input with a floating label that rises when focused/filled,
// and an electric-blue focus ring.
export default function FloatingLabelInput({ label, type = 'text', as = 'input', name, value, onChange, rows = 5 }) {
  const [focused, setFocused] = useState(false)
  const id = useId()
  const floated = focused || (value && value.length > 0)
  const Component = as === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="relative">
      <Component
        id={id}
        name={name}
        type={as === 'textarea' ? undefined : type}
        rows={as === 'textarea' ? rows : undefined}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="peer w-full bg-transparent border border-white/15 rounded-xl px-4 pt-6 pb-2 text-[color:var(--text-primary)] outline-none transition-colors duration-300 focus:border-electric-light resize-none"
        style={{ boxShadow: focused ? '0 0 0 3px rgba(56,189,248,0.18)' : 'none' }}
      />
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-body ${
          floated ? 'top-2 text-xs text-electric-light' : 'top-4 text-sm text-body-muted'
        }`}
      >
        {label}
      </label>
    </div>
  )
}

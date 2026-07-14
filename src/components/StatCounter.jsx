import { useCountUp } from '../hooks/useCountUp'

// Bold count-up number with a short blue underline accent, triggered when
// scrolled into view.
export default function StatCounter({ value, suffix = '', label }) {
  const { ref, value: current } = useCountUp(value)

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <span className="font-display text-4xl md:text-5xl font-bold text-[color:var(--text-primary)]">
        {current}
        {suffix}
      </span>
      <span className="w-10 h-[3px] bg-accent-gradient rounded-full" />
      <span className="text-sm text-body-muted">{label}</span>
    </div>
  )
}

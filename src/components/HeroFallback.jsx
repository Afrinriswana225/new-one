// Lightweight CSS-only stand-in for the 3D hero scene on mobile/touch
// devices, preserving the visual language (glow orb + drifting particles)
// without the WebGL cost.
export default function HeroFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute w-64 h-64 rounded-full bg-accent-gradient-radial opacity-40 blur-3xl animate-pulse-glow" />
      <div className="absolute w-40 h-40 rounded-full border border-electric-light/40 animate-spin-slow" />
      <div className="absolute w-56 h-56 rounded-full border border-white/10 animate-float" />
    </div>
  )
}

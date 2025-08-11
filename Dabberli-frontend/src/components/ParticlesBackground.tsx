// Added based on conversation requirement
export default function ParticlesBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="absolute -left-20 -top-20 h-[40rem] w-[40rem] opacity-30" viewBox="0 0 600 600">
        <defs>
          <radialGradient id="g" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#0EA5A8" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="300" fill="url(#g)"></circle>
      </svg>
    </div>
  )
}
'use client'

const items = [
  'Brand Films', 'Narrative Series', 'AI Production',
  'Visual Effects', 'Liquid Engine™', 'Creative Direction',
  'Immersive Worlds', 'Post Production',
]

export function MarqueeBand() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-studio-accent py-3.5 overflow-hidden border-y border-studio-accent/20">
      <div className="marquee-inner whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 text-[10px] font-black tracking-[0.35em] uppercase text-studio-black px-8"
          >
            {item}
            {i < doubled.length - 1 && (
              <span className="inline-block w-1 h-1 bg-studio-black/40 rounded-full" />
            )}
          </span>
        ))}
      </div>
    </div>
  )
}

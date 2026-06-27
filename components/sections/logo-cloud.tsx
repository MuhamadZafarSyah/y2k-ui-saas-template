interface LogoCloudProps {
  label: string
  partners: string[]
}

export function LogoCloud({ label, partners }: LogoCloudProps) {
  return (
    <section className="border-y-[3px] border-y2k-ink bg-white py-4 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-widest">
          {label}
        </span>
      </div>

      <div className="w-full overflow-hidden relative">
        <div className="animate-marquee flex gap-8 py-1.5 whitespace-nowrap">
          {[...partners, ...partners].map((partner, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 rounded border-2 border-y2k-ink px-3 py-1 bg-y2k-panel font-mono text-[11px] font-black text-y2k-ink hover:bg-y2k-lemon transition-colors cursor-default"
            >
              <span className="size-2 rounded-full bg-y2k-pink" />
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

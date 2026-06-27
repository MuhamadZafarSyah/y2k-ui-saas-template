import { Badge } from "@/components/ui/badge"
import { WindowControls } from "@/components/ui/window-controls"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import type { FeatureItem } from "@/app/data"

interface FeaturesSectionProps {
  badge: string
  headline: string
  subtext: string
  items: FeatureItem[]
  stats: { users: number; uptime: number; vulnerabilities: number }
}

export function FeaturesSection({ badge, headline, subtext, items, stats }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full gsap-features-trigger">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="pink" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
          {badge}
        </Badge>
        <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
          {headline}
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
          {subtext}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Feature 1 – Double size (col-span-8) */}
        <div className="md:col-span-8 gsap-feature-card">
          <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2" style={{ background: items[0].color }}>
              <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">assistant-core.dll</span>
              <WindowControls hideClose hideMaximize />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="lemon" className="font-black text-[9px]">{items[0].badge}</Badge>
                <span className="text-[11px] font-mono text-y2k-ink/40">v1.0.0</span>
              </div>
              <h3 className="font-black text-xl text-y2k-ink uppercase">{items[0].title}</h3>
              <p className="text-xs text-y2k-ink-muted leading-relaxed max-w-xl">{items[0].desc}</p>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t-2 border-dashed border-y2k-ink/15 gsap-stats-trigger">
                <div className="text-left">
                  <div className="font-mono font-black text-lg sm:text-2xl text-y2k-ink">
                    {stats.users.toLocaleString()}+
                  </div>
                  <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">active users</div>
                </div>
                <div className="text-left">
                  <div className="font-mono font-black text-lg sm:text-2xl text-y2k-ink">
                    {stats.uptime}%
                  </div>
                  <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">uptime node</div>
                </div>
                <div className="text-left">
                  <div className="font-mono font-black text-lg sm:text-2xl text-y2k-pink">
                    {stats.vulnerabilities}
                  </div>
                  <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">sec issues</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2 – Single size (col-span-4) */}
        <div className="md:col-span-4 gsap-feature-card">
          <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2" style={{ background: items[1].color }}>
              <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">terminal-plug.dll</span>
              <WindowControls hideClose hideMaximize />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-black text-xl text-y2k-ink uppercase">{items[1].title}</h3>
              <p className="text-xs text-y2k-ink-muted leading-relaxed">{items[1].desc}</p>
              {items[1].terminalCode && (
                <div className="rounded border-2 border-y2k-ink bg-y2k-ink p-2.5 font-mono text-[10px] text-y2k-mint">
                  <span className="text-y2k-pink">npm</span> install -g bytebuddy
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feature 3 – Single size (col-span-4) */}
        <div className="md:col-span-4 gsap-feature-card">
          <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2" style={{ background: items[2].color }}>
              <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">visual-trail.dll</span>
              <WindowControls hideClose hideMaximize />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-black text-xl text-y2k-ink uppercase">{items[2].title}</h3>
              <p className="text-xs text-y2k-ink-muted leading-relaxed">{items[2].desc}</p>
              {items[2].tooltip && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-pink px-2.5 py-1 text-xs font-bold text-y2k-ink cursor-help">
                      Hover me for sparkle
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="bg-y2k-lemon font-bold text-xs border-2 border-y2k-ink text-y2k-ink">
                    {items[2].tooltip}
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </div>
        </div>

        {/* Feature 4 – Double size (col-span-8) */}
        <div className="md:col-span-8 gsap-feature-card">
          <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2" style={{ background: items[3].color }}>
              <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">perf-sys.dll</span>
              <WindowControls hideClose hideMaximize />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="font-black text-xl text-y2k-ink uppercase">{items[3].title}</h3>
              <p className="text-xs text-y2k-ink-muted leading-relaxed">{items[3].desc}</p>
              {items[3].specs && (
                <div className="flex flex-wrap gap-2">
                  {items[3].specs.map((spec, i) => (
                    <Badge key={i} variant={i === 0 ? "blue" : i === 1 ? "mint" : "pink"} className="font-bold border">
                      {spec}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

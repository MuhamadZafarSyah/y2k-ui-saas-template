import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import type { StepItem } from "@/app/data"

interface WorkflowSectionProps {
  badge: string
  headline: string
  subtext: string
  steps: StepItem[]
}

export function WorkflowSection({ badge, headline, subtext, steps }: WorkflowSectionProps) {
  return (
    <section id="workflow" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="blue" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
            {badge}
          </Badge>
          <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
            {headline}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
            {subtext}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-lg border-2 border-y2k-ink bg-white p-6 shadow-[3px_3px_0px_#1b1b3a] flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-y2k-pink">{step.num}</span>
                <span className="font-mono text-[9px] font-black text-y2k-ink/30 uppercase">STEP</span>
              </div>
              <div>
                <h3 className="font-black text-base text-y2k-ink uppercase">{step.title}</h3>
                <p className="mt-2 text-xs text-y2k-ink-muted leading-relaxed">{step.desc}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 size-6 rounded-full border-2 border-y2k-ink bg-y2k-lemon flex items-center justify-center">
                  <ArrowRight className="size-3.5 text-y2k-ink" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

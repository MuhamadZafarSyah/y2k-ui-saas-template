import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import type { Testimonial } from "@/app/data"

interface TestimonialsSectionProps {
  badge: string
  headline: string
  subtext: string
  testimonials: Testimonial[]
}

export function TestimonialsSection({ badge, headline, subtext, testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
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

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((test, idx) => (
          <div
            key={idx}
            className="rounded-lg border-2 border-y2k-ink bg-white p-6 shadow-[3px_3px_0px_#1b1b3a] flex flex-col justify-between space-y-4 hover:-translate-y-0.5 duration-150"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="size-3.5 text-y2k-lemon" fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-y2k-ink leading-relaxed italic">
                &quot;{test.quote}&quot;
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-dashed border-y2k-ink/10">
              <div className="flex items-center gap-2">
                <Avatar className="size-8 border-2 border-y2k-ink shrink-0">
                  <AvatarFallback className="font-bold text-xs" style={{ background: test.color }}>
                    {test.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <h4 className="font-black text-xs text-y2k-ink leading-none">{test.name}</h4>
                  <span className="font-mono text-[9px] text-y2k-ink/50 font-bold">{test.handle}</span>
                </div>
              </div>
              <Badge variant="outline" className="font-black text-[8px] tracking-wider py-0 px-1.5 border h-4">
                {test.badge}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

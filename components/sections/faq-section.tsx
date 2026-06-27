import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import type { FAQItem } from "@/app/data"

interface FAQSectionProps {
  badge: string
  headline: string
  items: FAQItem[]
}

export function FAQSection({ badge, headline, items }: FAQSectionProps) {
  return (
    <section id="faq" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full">
      <div className="max-w-3xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="blue" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
            {badge}
          </Badge>
          <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
            {headline}
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((faq, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`}>
              <AccordionTrigger className="text-xs sm:text-sm font-black uppercase text-y2k-ink">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm leading-relaxed text-y2k-ink-muted">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

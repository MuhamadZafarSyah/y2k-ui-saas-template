"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WindowControls } from "@/components/ui/window-controls"
import { CheckCircle2 } from "lucide-react"
import { useState } from "react"
import type { PricingTier } from "@/app/data"

interface PricingSectionProps {
  badge: string
  headline: string
  subtext: string
  monthlyLabel: string
  yearlyLabel: string
  tiers: PricingTier[]
  onSelect: () => void
}

export function PricingSection({ badge, headline, subtext, monthlyLabel, yearlyLabel, tiers, onSelect }: PricingSectionProps) {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly")

  return (
    <section id="pricing" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full gsap-pricing-trigger">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="mint" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
            {badge}
          </Badge>
          <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
            {headline}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
            {subtext}
          </p>

          <div className="mt-6 flex justify-center">
            <div className="inline-flex rounded-lg border-2 border-y2k-ink p-1 bg-white">
              <button
                onClick={() => setPeriod("monthly")}
                className={`px-4 py-1.5 rounded text-xs font-black uppercase transition-all duration-150 ${period === "monthly" ? "bg-y2k-lemon border-2 border-y2k-ink text-y2k-ink" : "bg-transparent text-y2k-ink-muted"}`}
              >
                {monthlyLabel}
              </button>
              <button
                onClick={() => setPeriod("yearly")}
                className={`px-4 py-1.5 rounded text-xs font-black uppercase transition-all duration-150 ${period === "yearly" ? "bg-y2k-lemon border-2 border-y2k-ink text-y2k-ink" : "bg-transparent text-y2k-ink-muted"}`}
              >
                {yearlyLabel}
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`gsap-pricing-card rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between relative transition-transform hover:-translate-y-0.5 duration-150 ${tier.popular ? "border-[3px] scale-[1.02] z-10 shadow-[6px_6px_0px_#1b1b3a]" : ""}`}
            >
              <div
                className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2"
                style={{ background: tier.accentColor }}
              >
                <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">
                  {tier.name.toLowerCase().replace(/\s+/g, "-")}.cfg
                </span>
                <WindowControls hideClose hideMaximize />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-black text-lg text-y2k-ink uppercase">{tier.name}</h3>
                  <p className="mt-1 text-[11px] text-y2k-ink-muted leading-snug">{tier.desc}</p>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-mono font-black text-3xl text-y2k-ink">
                      {period === "monthly" ? tier.priceMonthly : tier.priceYearly}
                    </span>
                    <span className="font-mono text-[10px] text-y2k-ink/50 font-bold uppercase">
                      / {period === "monthly" ? "mo" : "yr"}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-dashed border-y2k-ink/10 pt-4">
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-y2k-ink">
                      <CheckCircle2 className="size-4 text-y2k-ink shrink-0 mt-0.5" style={{ fill: tier.accentColor }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Button
                    variant={tier.popular ? "default" : "outline"}
                    className="w-full h-9 text-xs font-black border-2 border-y2k-ink"
                    onClick={onSelect}
                  >
                    {tier.buttonText}
                  </Button>
                </div>
              </div>

              {tier.popular && (
                <div className="absolute top-8 right-2 rotate-12">
                  <Badge variant="mint" className="font-black text-[8px] border shadow">POPULAR</Badge>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

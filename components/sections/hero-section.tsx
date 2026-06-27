"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { WindowControls } from "@/components/ui/window-controls"
import { Sparkles, Download } from "lucide-react"

interface HeroSectionProps {
  data: {
    badge: string
    headline: string
    highlight: string
    description: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string }
    socialProof: string
    mockup: {
      title: string
      appName: string
      version: string
      terminalLines: string[]
      warning: string
    }
  }
  onOpenChat: () => void
}

export function HeroSection({ data, onOpenChat }: HeroSectionProps) {
  return (
    <section className="relative py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
      <div className="absolute top-8 left-[10%] pointer-events-none animate-twinkle opacity-70">
        <Sparkles className="size-5 text-y2k-pink" />
      </div>
      <div className="absolute top-[60%] right-[5%] pointer-events-none animate-twinkle opacity-60" style={{ animationDelay: "0.8s" }}>
        <Sparkles className="size-4 text-y2k-lemon" />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-white px-2.5 py-0.5 gsap-hero-animate">
            <span className="size-2 rounded-full bg-y2k-mint animate-pulse" />
            <span className="font-mono text-[9px] font-black text-y2k-ink uppercase tracking-widest">
              {data.badge}
            </span>
          </div>

          <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-y2k-ink gsap-hero-animate">
            {data.headline}
            <span className="block relative mt-1">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-y2k-pink via-y2k-lilac to-y2k-blue font-black uppercase">
                {data.highlight}
              </span>
              <span className="absolute inset-x-0 bottom-1.5 h-[6px] rounded-sm bg-y2k-lemon -z-10" />
            </span>
          </h1>

          <p className="text-sm sm:text-base text-y2k-ink-muted leading-relaxed max-w-lg mx-auto lg:mx-0 gsap-hero-animate">
            {data.description}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 gsap-hero-animate">
            <Link href={data.primaryCta.href}>
              <Button variant="default" size="lg" className="h-10 text-xs font-black border-[2.5px] border-y2k-ink px-6">
                <Download className="size-4 mr-1.5" />
                {data.primaryCta.label}
              </Button>
            </Link>
            <Link href={data.secondaryCta.href}>
              <Button variant="outline" size="lg" className="h-10 text-xs font-black border-[2.5px] border-y2k-ink px-6">
                {data.secondaryCta.label}
              </Button>
            </Link>
          </div>

          <div className="pt-4 border-t-2 border-dashed border-y2k-ink/10 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-y2k-ink/60 gsap-hero-animate">
            <div className="flex -space-x-1.5">
              {["ZS", "CA", "RC"].map((initials, i) => (
                <Avatar key={i} className="size-6 border-2 border-y2k-ink">
                  <AvatarFallback className={`${i === 0 ? "bg-y2k-blue" : i === 1 ? "bg-y2k-pink" : "bg-y2k-lemon"} font-bold text-[9px]`}>
                    {initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span>{data.socialProof}</span>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center gsap-hero-animate">
          <div className="w-full max-w-md rounded-lg border-[3px] border-y2k-ink bg-white shadow-[6px_6px_0px_#1b1b3a] overflow-hidden">
            <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-blue">
              <div className="flex items-center gap-2.5">
                <span className="y2k-title-dots" aria-hidden>
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                </span>
                <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-wider">
                  {data.mockup.title}
                </span>
              </div>
              <WindowControls hideClose hideMaximize />
            </div>

            <div className="p-6 bg-y2k-panel/20 flex flex-col items-center text-center space-y-4">
              <div className="size-16 rounded border-2 border-y2k-ink bg-y2k-pink flex items-center justify-center font-bold text-3xl shadow-[3px_3px_0px_#1b1b3a]">
                🤖
              </div>
              <div>
                <h2 className="font-black text-lg text-y2k-ink uppercase">{data.mockup.appName}</h2>
                <p className="font-mono text-[10px] text-y2k-ink/50 font-bold">{data.mockup.version}</p>
              </div>

              <div className="w-full rounded border-2 border-y2k-ink bg-white p-3 font-mono text-[11px] text-left text-y2k-ink space-y-1.5">
                {data.mockup.terminalLines.map((line, i) => (
                  <div key={i} className={i === 0 ? "text-y2k-pink font-bold" : ""}>{line}</div>
                ))}
                <div className="flex items-center gap-1 text-y2k-mint font-bold animate-pulse">
                  <span>_</span>
                </div>
              </div>

              <div className="w-full flex gap-2">
                <Button variant="default" className="flex-1 h-8 text-[11px] font-black border-2 border-y2k-ink" onClick={onOpenChat}>
                  Open Buddy Chat
                </Button>
                <Link href="#features" className="flex-1">
                  <Button variant="outline" className="w-full h-8 text-[11px] font-black border-2 border-y2k-ink">
                    View Specs
                  </Button>
                </Link>
              </div>
            </div>

            <div className="border-t-[3px] border-y2k-ink bg-y2k-lemon p-2 text-center">
              <span className="font-mono text-[9px] font-black text-y2k-ink uppercase tracking-widest">
                {data.mockup.warning}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

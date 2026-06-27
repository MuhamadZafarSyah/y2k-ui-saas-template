"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WindowControls } from "@/components/ui/window-controls"
import { Send } from "lucide-react"
import { useState } from "react"

interface NewsletterSectionProps {
  windowTitle: string
  headline: string
  subtext: string
  placeholder: string
  buttonLabel: string
  onSubmit: (email: string) => void
}

export function NewsletterSection({
  windowTitle, headline, subtext, placeholder, buttonLabel, onSubmit,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) onSubmit(email)
  }

  return (
    <section className="py-14 sm:py-20 px-4 max-w-4xl mx-auto w-full">
      <div className="rounded-lg border-[3px] border-y2k-ink bg-white overflow-hidden shadow-[6px_6px_0px_#1b1b3a]">
        <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-pink">
          <div className="flex items-center gap-2.5">
            <span className="y2k-title-dots" aria-hidden>
              <span className="rounded-full size-2 bg-y2k-ink" />
              <span className="rounded-full size-2 bg-y2k-ink" />
              <span className="rounded-full size-2 bg-y2k-ink" />
            </span>
            <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-wider">
              {windowTitle}
            </span>
          </div>
          <WindowControls hideClose hideMaximize />
        </div>

        <div className="p-6 sm:p-10 text-center space-y-6 bg-y2k-panel/10">
          <div className="max-w-xl mx-auto space-y-3">
            <h3 className="font-black text-2xl sm:text-3xl text-y2k-ink uppercase tracking-tight">
              {headline}
            </h3>
            <p className="text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
              {subtext}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5">
            <Input
              type="email"
              placeholder={placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 h-10 border-2 border-y2k-ink bg-white text-xs font-semibold px-4 placeholder:text-y2k-ink/40"
            />
            <Button type="submit" variant="default" className="h-10 text-xs font-black border-2 border-y2k-ink px-6 shrink-0">
              <Send className="size-3.5 mr-1" />
              {buttonLabel}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WindowControls } from "@/components/ui/window-controls"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

interface ShowcaseSectionProps {
  badge: string
  headline: string
  subtext: string
  windowTitle: string
  onOpenChat: () => void
}

export function ShowcaseSection({ badge, headline, subtext, windowTitle, onOpenChat }: ShowcaseSectionProps) {
  return (
    <section id="showcase" className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="lemon" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
          {badge}
        </Badge>
        <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
          {headline}
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
          {subtext}
        </p>
      </div>

      <div className="rounded-lg border-[3px] border-y2k-ink bg-white shadow-[6px_6px_0px_#1b1b3a] overflow-hidden max-w-4xl mx-auto">
        <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-lemon">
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

        <div className="p-4 sm:p-6 bg-y2k-panel/20">
          <Tabs defaultValue="buddy-chat" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="buddy-chat">💬 Buddy Chat</TabsTrigger>
              <TabsTrigger value="terminal-integration">💻 Terminal Link</TabsTrigger>
              <TabsTrigger value="skin-generator">🎨 Skin Editor</TabsTrigger>
            </TabsList>

            <TabsContent value="buddy-chat" className="bg-white p-4 border-2 border-y2k-ink rounded-md space-y-4">
              <div className="flex items-center justify-between border-b pb-2 border-y2k-ink/10">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💬</span>
                  <span className="font-black text-xs text-y2k-ink uppercase">Buddy chat logs</span>
                </div>
                <Badge variant="mint" className="text-[9px]">ACTIVE</Badge>
              </div>
              <div className="h-44 overflow-y-auto border-2 border-y2k-ink rounded bg-y2k-panel/10 p-3 space-y-3 font-mono text-[11px]">
                <div className="text-y2k-pink font-bold">ByteBuddy: &gt; How can I assist you Zafar?</div>
                <div className="text-y2k-ink">User: &gt; Can you help me write CSS borders?</div>
                <div className="text-y2k-blue font-bold">ByteBuddy: &gt; Absolutely! Always use &apos;2px solid #1b1b3a&apos; for that authentic Y2K aesthetic. ◕‿◕</div>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Type message to ByteBuddy..." className="text-xs border-2 h-9" />
                <Button variant="default" size="sm" className="h-9 border-2 border-y2k-ink" onClick={onOpenChat}>
                  Send
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="terminal-integration" className="bg-white p-4 border-2 border-y2k-ink rounded-md space-y-4">
              <div className="flex items-center justify-between border-b pb-2 border-y2k-ink/10">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💻</span>
                  <span className="font-black text-xs text-y2k-ink uppercase">Terminal Integration CLI</span>
                </div>
              </div>
              <p className="text-xs text-y2k-ink-muted">
                Explain errors and test commands right inside your CMD/Bash emulator with retro color highlights.
              </p>
              <div className="rounded border-2 border-y2k-ink bg-y2k-ink p-4 font-mono text-[11px] text-y2k-mint leading-relaxed">
                <div>&gt; bytebuddy check-build</div>
                <div className="text-white/40">Scanning project dependencies...</div>
                <div className="text-y2k-lemon">Warning: Altavista Search is deprecated. Using AltaVista v2.1.</div>
                <div className="text-y2k-mint">Success: Build configured successfully in 0.4s!</div>
              </div>
            </TabsContent>

            <TabsContent value="skin-generator" className="bg-white p-4 border-2 border-y2k-ink rounded-md space-y-4">
              <div className="flex items-center justify-between border-b pb-2 border-y2k-ink/10">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🎨</span>
                  <span className="font-black text-xs text-y2k-ink uppercase">Skin Customizer</span>
                </div>
              </div>
              <p className="text-xs text-y2k-ink-muted">
                Pick a desktop buddy skin flavor. Change color codes inside code config.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {["Hot Pink Skin", "Cyber Blue Skin", "Lemon Spark Skin", "Fresh Mint Skin"].map((skin, i) => (
                  <span
                    key={skin}
                    className={`inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink px-3 py-1.5 text-xs font-bold text-y2k-ink cursor-pointer hover:-translate-y-0.5 transition-transform ${
                      i === 0 ? "bg-y2k-pink" : i === 1 ? "bg-y2k-blue" : i === 2 ? "bg-y2k-lemon" : "bg-y2k-mint"
                    }`}
                  >
                    {skin}
                  </span>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}

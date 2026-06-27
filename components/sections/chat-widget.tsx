"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { WindowControls } from "@/components/ui/window-controls"
import { useState } from "react"

interface ChatWidgetProps {
  welcomeMessage: string
  placeholder: string
  sendLabel: string
  title: string
}

export function ChatWidget({ welcomeMessage, placeholder, sendLabel, title }: ChatWidgetProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Array<{ sender: "user" | "buddy"; text: string }>>([
    { sender: "buddy", text: welcomeMessage },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMsgs = [...messages, { sender: "user" as const, text: input }]
    setMessages(newMsgs)
    setInput("")

    setTimeout(() => {
      let response = "Bzzzt! Command not recognized. Try asking about 'pricing' or 'install'."
      const lower = input.toLowerCase()
      if (lower.includes("pricing") || lower.includes("price") || lower.includes("bayar")) {
        response = "ByteBuddy suggests the 'Power User' plan! It's only $9/month and unlocks custom skins! ◕‿◕"
      } else if (lower.includes("install") || lower.includes("setup") || lower.includes("download")) {
        response = "Easy! Run 'git clone https://github.com/MuhamadZafarSyah/y2k-ui-saas-template.git' and then run 'npm install'!"
      } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hei")) {
        response = "Hello there! Need assistance packing your SaaS website into a Y2K box? I am ready!"
      }
      setMessages((prev) => [...prev, { sender: "buddy", text: response }])
    }, 800)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center justify-center size-12 rounded-full border-[3px] border-y2k-ink bg-y2k-pink text-y2k-ink shadow-[3px_3px_0px_#1b1b3a] hover:-translate-y-0.5 active:scale-95 duration-100 font-bold text-xl group relative"
          aria-label="Open chat assistant"
        >
          🤖
          <span className="absolute -top-1.5 -right-1.5 rounded-full border border-y2k-ink bg-y2k-lemon px-1.5 py-0.5 font-mono text-[7px] font-black uppercase text-y2k-ink animate-bounce">
            chat
          </span>
        </button>
      ) : (
        <div className="w-72 rounded-lg border-[3px] border-y2k-ink bg-white shadow-[6px_6px_0px_#1b1b3a] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-3 py-1.5 bg-y2k-pink">
            <div className="flex items-center gap-1.5">
              <span className="text-sm">🤖</span>
              <span className="font-mono text-[10px] font-black text-y2k-ink uppercase">{title}</span>
            </div>
            <WindowControls hideMinimize hideMaximize onClose={() => setOpen(false)} />
          </div>

          <div className="h-48 overflow-y-auto p-3 bg-y2k-panel/10 space-y-2.5 font-mono text-[10px]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded border-2 border-y2k-ink p-2 ${msg.sender === "user" ? "bg-y2k-lemon text-y2k-ink" : "bg-white text-y2k-ink"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex border-t-2 border-y2k-ink p-2 gap-1.5 bg-y2k-panel/15">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              className="flex-1 h-7 text-[10px] border-2 bg-white"
            />
            <Button type="submit" variant="default" className="h-7 text-[9px] font-black border-2 border-y2k-ink px-3">
              {sendLabel}
            </Button>
          </form>
        </div>
      )}
    </div>
  )
}

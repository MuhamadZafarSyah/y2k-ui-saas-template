"use client"

import * as React from "react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { WindowControls } from "@/components/ui/window-controls"
import { Dialog, DialogContent, DialogTrigger, DialogClose, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  Bot,
  Sparkles,
  Download,
  Layout,
  Check,
  HelpCircle,
  Send,
  Terminal,
  ArrowRight,
  Smile,
  Shield,
  Activity,
  Cpu,
  Star,
  CheckCircle2,
  Menu,
  X,
  MessageSquare,
  MessageCircle,
} from "lucide-react"

// Register ScrollTrigger client-side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// ────────────────────────────────────────────────────────
// DATA DEFINITIONS
// ────────────────────────────────────────────────────────

const retroPartners = [
  "Netscape Navigator",
  "ICQ Chat client",
  "AltaVista Search",
  "Winamp Player",
  "Napster Share",
  "WebCrawler Bot",
  "Geocities Builder",
  "Lycos Search",
]

const featuresList = [
  {
    title: "Instant Desktop Assistant",
    badge: "v1.0",
    desc: "ByteBuddy sits directly on your desktop window as an active agent, assisting you with coding, writing, and retro gaming.",
    color: "var(--y2k-pink)",
  },
  {
    title: "Context-Aware Coding",
    badge: "SMART",
    desc: "Plugs directly into your terminal environment to explain errors, write scripts, and refactor code, using the classic terminal styling.",
    color: "var(--y2k-blue)",
  },
  {
    title: "Sparkle Cursor & Effects",
    badge: "FUN",
    desc: "Every answer from ByteBuddy is decorated with sparkle trails, pixel bubbles, and nostalgic retro sounds (which you can toggle).",
    color: "var(--y2k-lemon)",
  },
  {
    title: "Ultra-Lightweight Engine",
    badge: "FAST",
    desc: "Requires less than 16MB of RAM. Runs flawlessly on modern machines or retro machines running Windows 98/2000.",
    color: "var(--y2k-mint)",
  },
]

const steps = [
  {
    num: "01",
    title: "Clone or Use Template",
    desc: "Clone this repo or click 'Use this template' to instantly create your own project repository.",
  },
  {
    num: "02",
    title: "Double-Click Setup",
    desc: "Run 'npm install' to fetch dependencies. Everything runs locally with no complex cloud configs.",
  },
  {
    num: "03",
    title: "Launch & Customize",
    desc: "Run 'npm run dev' to spin up the local server, then customize the copy and colors in app/page.tsx.",
  },
]

const pricingTiers = [
  {
    name: "Free Trial",
    priceMonthly: "$0",
    priceYearly: "$0",
    desc: "Get started with basic digital assistance.",
    features: [
      "10 buddy questions / day",
      "Standard Clippy skin",
      "Terminal integration",
      "Community forum access",
    ],
    accentColor: "var(--y2k-blue)",
    buttonText: "Download v1.0",
  },
  {
    name: "Power User",
    priceMonthly: "$9",
    priceYearly: "$79",
    desc: "For developers wanting retro-aesthetic speed.",
    features: [
      "Unlimited buddy questions",
      "Custom themes & colors",
      "Advanced terminal shell access",
      "Priority email support",
    ],
    accentColor: "var(--y2k-pink)",
    buttonText: "Upgrade to Power",
    popular: true,
  },
  {
    name: "Startup Crew",
    priceMonthly: "$29",
    priceYearly: "$239",
    desc: "Perfect for indie hacking squads.",
    features: [
      "Everything in Power User",
      "Shared teammate windows",
      "Custom branding assets",
      "24/7 ICQ/IRC pager support",
    ],
    accentColor: "var(--y2k-lemon)",
    buttonText: "Get Crew Pack",
  },
  {
    name: "Enterprise",
    priceMonthly: "$99",
    priceYearly: "$799",
    desc: "Offline-capable self-hosted deployment.",
    features: [
      "Unlimited seats",
      "Self-hosted offline model",
      "SLA support contract",
      "Custom mascot development",
    ],
    accentColor: "var(--y2k-mint)",
    buttonText: "Contact Sales",
  },
]

const testimonials = [
  {
    name: "zafar.syah",
    handle: "@indie_zafar",
    avatar: "ZS",
    quote: "ByteBuddy helped me launch my retro portfolio in three hours. The Winamp sound effects on click are pure nostalgia gold!",
    badge: "FOUNDER",
    color: "var(--y2k-blue)",
  },
  {
    name: "charlie.net",
    handle: "@web_archaeologist",
    avatar: "CA",
    quote: "Finally a tool that doesn't look like another boring SaaS wrapper. The software-box packaging is legendary.",
    badge: "DESIGNER",
    color: "var(--y2k-pink)",
  },
  {
    name: "retroCoder99",
    handle: "@retro_coder",
    avatar: "RC",
    quote: "Runs with virtually zero RAM footprint. Integrated beautifully with my terminal emulator. Absolutely stellar template.",
    badge: "DEVELOPER",
    color: "var(--y2k-mint)",
  },
]

const faqItems = [
  {
    q: "Apa itu ByteBuddy?",
    a: "ByteBuddy adalah asisten desktop digital fiktif bertenaga AI dengan visual retro khas Y2K. Template ini menggunakan ByteBuddy sebagai demo produk untuk mendemonstrasikan landing page marketing yang utuh.",
  },
  {
    q: "Apakah template ini mendukung responsif mobile?",
    a: "Ya! Seluruh layout beralih secara anggun ke model satu kolom pada perangkat seluler, dengan drawer navigasi yang mudah diakses dan target sentuh minimal 44x44px.",
  },
  {
    q: "Bagaimana cara melakukan deployment?",
    a: "Anda cukup melakukan clone repository ini, menyesuaikan file konfigurasi dan copy, lalu melakukan deploy ke platform cloud seperti Vercel, Netlify, atau Cloudflare Pages dengan satu kali klik.",
  },
  {
    q: "Apakah animasi GSAP aman untuk reduced motion?",
    a: "Tentu. Seluruh komponen animasi GSAP dibungkus dengan pengecekan media query 'prefers-reduced-motion: reduce', sehingga animasi akan dimatikan otomatis bila pengguna mengaktifkan preferensi tersebut.",
  },
]

// ────────────────────────────────────────────────────────
// COMPONENT
// ────────────────────────────────────────────────────────

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [pricingPeriod, setPricingPeriod] = useState<"monthly" | "yearly">("monthly")
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [showNewsletterModal, setShowNewsletterModal] = useState(false)
  
  // Stats counter states
  const [usersCount, setUsersCount] = useState(0)
  const [uptimePct, setUptimePct] = useState(0)
  const [vulnerabilitiesCount, setVulnerabilitiesCount] = useState(0)

  // Floating chatbot states
  const [showMascotChat, setShowMascotChat] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "buddy"; text: string }>>([
    { sender: "buddy", text: "Hello! I am ByteBuddy v1.0. Ask me anything about this template!" },
  ])

  // GSAP Refs
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const workflowRef = useRef<HTMLDivElement>(null)
  const pricingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // GSAP ScrollTrigger Animations
    if (typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Hero reveal
      gsap.fromTo(
        ".gsap-hero-animate",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" }
      )

      // Stats Count Up triggers
      ScrollTrigger.create({
        trigger: ".gsap-stats-trigger",
        start: "top 80%",
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: 12540,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () {
              setUsersCount(Math.floor(this.targets()[0].val))
            }
          })
          gsap.to({ val: 0 }, {
            val: 99.98,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () {
              setUptimePct(parseFloat(this.targets()[0].val.toFixed(2)))
            }
          })
          gsap.to({ val: 0 }, {
            val: 0, // 0 security issues
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () {
              setVulnerabilitiesCount(Math.floor(this.targets()[0].val))
            }
          })
        }
      })

      // Features section stagger
      gsap.fromTo(
        ".gsap-feature-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".gsap-features-trigger",
            start: "top 75%",
          }
        }
      )

      // Pricing cards stagger
      gsap.fromTo(
        ".gsap-pricing-card",
        { opacity: 0, scale: 0.95, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".gsap-pricing-trigger",
            start: "top 75%",
          }
        }
      )
    } else {
      // Fallback values if reduced-motion is active
      setUsersCount(12540)
      setUptimePct(99.98)
      setVulnerabilitiesCount(0)
    }

    return () => {
      // Clean up ScrollTrigger instances on unmount
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newsletterEmail) {
      setShowNewsletterModal(true)
    }
  }

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return

    const newMsgs = [...chatMessages, { sender: "user" as const, text: chatInput }]
    setChatMessages(newMsgs)
    setChatInput("")

    // Simple buddy responses
    setTimeout(() => {
      let responseText = "Bzzzt! Command not recognized. Try asking about 'pricing' or 'install'."
      const lower = chatInput.toLowerCase()
      if (lower.includes("pricing") || lower.includes("price") || lower.includes("bayar")) {
        responseText = "ByteBuddy suggests the 'Power User' plan! It's only $9/month and unlocks custom skins! ◕‿◕"
      } else if (lower.includes("install") || lower.includes("setup") || lower.includes("download")) {
        responseText = "Easy! Run 'git clone https://github.com/MuhamadZafarSyah/y2k-ui-saas-template.git' and then run 'npm install'!"
      } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hei")) {
        responseText = "Hello there! Need assistance packing your SaaS website into a Y2K box? I am ready!"
      }
      setChatMessages(prev => [...prev, { sender: "buddy", text: responseText }])
    }, 800)
  }

  return (
    <TooltipProvider>
      <div className="relative min-h-screen flex flex-col selection:bg-y2k-pink selection:text-y2k-ink bg-background font-sans overflow-x-hidden">
        {/* Decorative Grid Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.03] -z-10"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #1b1b3a 25%, transparent 25%), linear-gradient(-45deg, #1b1b3a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1b1b3a 75%), linear-gradient(-45deg, transparent 75%, #1b1b3a 75%)",
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
          }}
        />

        {/* ────────────────────────────────────────────────────────
            1. NAVBAR SECTION
            ──────────────────────────────────────────────────────── */}
        <nav className="sticky top-0 z-40 w-full border-b-[3px] border-y2k-ink bg-white/95 backdrop-blur-[2px]">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            {/* Logo */}
            <Link href="#" className="flex items-center gap-2 font-mono group">
              <span className="flex size-7 items-center justify-center rounded border-2 border-y2k-ink bg-y2k-pink text-y2k-ink font-black text-xs leading-none shadow-[2px_2px_0px_#1b1b3a] group-hover:bg-y2k-lemon transition-colors">
                🤖
              </span>
              <span className="font-black text-sm tracking-tighter text-y2k-ink uppercase flex items-center gap-1.5">
                ByteBuddy
                <Badge variant="mint" size="sm" className="font-black text-[8px] py-0 px-1 tracking-wider h-4 border">
                  V1.0
                </Badge>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors">
                Features
              </Link>
              <Link href="#workflow" className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors">
                Workflow
              </Link>
              <Link href="#showcase" className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors">
                Showcase
              </Link>
              <Link href="#pricing" className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors">
                Pricing
              </Link>
              <Link href="#faq" className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors">
                FAQ
              </Link>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a href="#pricing">
                <Button variant="default" size="sm" className="h-8 text-xs font-black border-2 border-y2k-ink">
                  <Download className="size-3.5" />
                  Install Now
                </Button>
              </a>
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden size-8 items-center justify-center rounded border-2 border-y2k-ink bg-white active:bg-y2k-panel"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

          {/* Mobile Drawer menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t-2 border-y2k-ink bg-white p-4 space-y-4 flex flex-col">
              <Link
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
              >
                Features
              </Link>
              <Link
                href="#workflow"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
              >
                Workflow
              </Link>
              <Link
                href="#showcase"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
              >
                Showcase
              </Link>
              <Link
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
              >
                Pricing
              </Link>
              <Link
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
              >
                FAQ
              </Link>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="default" size="sm" className="w-full text-xs font-black border-2 border-y2k-ink py-2">
                  <Download className="size-3.5 mr-1" />
                  Install Now
                </Button>
              </a>
            </div>
          )}
        </nav>

        {/* ────────────────────────────────────────────────────────
            2. HERO SECTION
            ──────────────────────────────────────────────────────── */}
        <section ref={heroRef} className="relative py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
          {/* Decorative Sparkle items */}
          <div className="absolute top-8 left-[10%] pointer-events-none animate-twinkle opacity-70">
            <Sparkles className="size-5 text-y2k-pink" />
          </div>
          <div className="absolute top-[60%] right-[5%] pointer-events-none animate-twinkle opacity-60" style={{ animationDelay: "0.8s" }}>
            <Sparkles className="size-4 text-y2k-lemon" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Hero Left Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-white px-2.5 py-0.5 gsap-hero-animate">
                <span className="size-2 rounded-full bg-y2k-mint animate-pulse" />
                <span className="font-mono text-[9px] font-black text-y2k-ink uppercase tracking-widest">
                  ByteBuddy AI Assistant
                </span>
              </div>

              <h1 className="font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-y2k-ink gsap-hero-animate">
                Meet your AI
                <span className="block relative mt-1">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-y2k-pink via-y2k-lilac to-y2k-blue font-black uppercase">
                    desktop buddy
                  </span>
                  <span className="absolute inset-x-0 bottom-1.5 h-[6px] rounded-sm bg-y2k-lemon -z-10" />
                </span>
              </h1>

              <p className="text-sm sm:text-base text-y2k-ink-muted leading-relaxed max-w-lg mx-auto lg:mx-0 gsap-hero-animate">
                The retro-flavored virtual assistant designed to live right inside your app framework.
                Built to package code prompts, terminal outputs, and system tasks in desktop windows.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 gsap-hero-animate">
                <a href="#pricing">
                  <Button variant="default" size="lg" className="h-10 text-xs font-black border-[2.5px] border-y2k-ink px-6">
                    <Download className="size-4 mr-1.5" />
                    Download Installer
                  </Button>
                </a>
                <a href="#showcase">
                  <Button variant="outline" size="lg" className="h-10 text-xs font-black border-[2.5px] border-y2k-ink px-6">
                    Live Demo
                  </Button>
                </a>
              </div>

              {/* Social proof / Mini counter */}
              <div className="pt-4 border-t-2 border-dashed border-y2k-ink/10 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-y2k-ink/60 gsap-hero-animate">
                <div className="flex -space-x-1.5">
                  <Avatar className="size-6 border-2 border-y2k-ink">
                    <AvatarFallback className="bg-y2k-blue font-bold text-[9px]">ZS</AvatarFallback>
                  </Avatar>
                  <Avatar className="size-6 border-2 border-y2k-ink">
                    <AvatarFallback className="bg-y2k-pink font-bold text-[9px]">CA</AvatarFallback>
                  </Avatar>
                  <Avatar className="size-6 border-2 border-y2k-ink">
                    <AvatarFallback className="bg-y2k-lemon font-bold text-[9px]">RC</AvatarFallback>
                  </Avatar>
                </div>
                <span>Trusted by 10,000+ software curators</span>
              </div>
            </div>

            {/* Hero Right Column: Software Box / Mockup Window */}
            <div className="lg:col-span-6 flex justify-center gsap-hero-animate">
              <div className="w-full max-w-md rounded-lg border-[3px] border-y2k-ink bg-white shadow-[6px_6px_0px_#1b1b3a] overflow-hidden">
                {/* Title Bar */}
                <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-blue">
                  <div className="flex items-center gap-2.5">
                    <span className="y2k-title-dots" aria-hidden>
                      <span className="rounded-full size-2 bg-y2k-ink" />
                      <span className="rounded-full size-2 bg-y2k-ink" />
                      <span className="rounded-full size-2 bg-y2k-ink" />
                    </span>
                    <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-wider">
                      bytebuddy-setup.exe
                    </span>
                  </div>
                  <WindowControls hideClose hideMaximize />
                </div>

                {/* Box body */}
                <div className="p-6 bg-y2k-panel/20 flex flex-col items-center text-center space-y-4">
                  <div className="size-16 rounded border-2 border-y2k-ink bg-y2k-pink flex items-center justify-center font-bold text-3xl shadow-[3px_3px_0px_#1b1b3a]">
                    🤖
                  </div>
                  <div>
                    <h2 className="font-black text-lg text-y2k-ink uppercase">ByteBuddy Assistant</h2>
                    <p className="font-mono text-[10px] text-y2k-ink/50 font-bold">Release v1.0.2 (MIT License)</p>
                  </div>

                  <div className="w-full rounded border-2 border-y2k-ink bg-white p-3 font-mono text-[11px] text-left text-y2k-ink space-y-1.5">
                    <div className="text-y2k-pink font-bold">ByteBuddy: &gt; Hello Zafar!</div>
                    <div>ByteBuddy: &gt; Desktop client ready.</div>
                    <div>ByteBuddy: &gt; Ready to assist with SaaS coding...</div>
                    <div className="flex items-center gap-1 text-y2k-mint font-bold animate-pulse">
                      <span>_</span>
                    </div>
                  </div>

                  <div className="w-full flex gap-2">
                    <Button variant="default" className="flex-1 h-8 text-[11px] font-black border-2 border-y2k-ink" onClick={() => setShowMascotChat(true)}>
                      Open Buddy Chat
                    </Button>
                    <a href="#features" className="flex-1">
                      <Button variant="outline" className="w-full h-8 text-[11px] font-black border-2 border-y2k-ink">
                        View Specs
                      </Button>
                    </a>
                  </div>
                </div>

                {/* Box Footer Banner */}
                <div className="border-t-[3px] border-y2k-ink bg-y2k-lemon p-2 text-center">
                  <span className="font-mono text-[9px] font-black text-y2k-ink uppercase tracking-widest">
                    ⚠️ warning: highly addictive retro buddy assistant
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────
            3. LOGO CLOUD TICKER (MARQUEE)
            ──────────────────────────────────────────────────────── */}
        <section className="border-y-[3px] border-y2k-ink bg-white py-4 overflow-hidden relative">
          <div className="max-w-6xl mx-auto px-4 mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-widest">
              trusted by retro corporations
            </span>
          </div>

          <div className="w-full overflow-hidden relative">
            <div className="animate-marquee flex gap-8 py-1.5 whitespace-nowrap">
              {/* Double arrays for endless loops */}
              {[...retroPartners, ...retroPartners].map((partner, idx) => (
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

        {/* ────────────────────────────────────────────────────────
            4. FEATURES SECTION (BENTO GRID)
            ──────────────────────────────────────────────────────── */}
        <section id="features" className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full gsap-features-trigger">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="pink" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
              App Features
            </Badge>
            <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
              Bento boxes full of retro features
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
              No generic cards. We pack features in flat windows decorated with nostalgic tokens.
            </p>
          </div>

          {/* Bento grid layout */}
          <div className="grid gap-6 md:grid-cols-12">
            {/* Feature 1 (Double size) */}
            <div className="md:col-span-8 gsap-feature-card">
              <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2 bg-y2k-pink">
                  <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">assistant-core.dll</span>
                  <WindowControls hideClose hideMaximize />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="lemon" className="font-black text-[9px]">DEFAULT FEATURE</Badge>
                    <span className="text-[11px] font-mono text-y2k-ink/40">v1.0.0</span>
                  </div>
                  <h3 className="font-black text-xl text-y2k-ink uppercase">{featuresList[0].title}</h3>
                  <p className="text-xs text-y2k-ink-muted leading-relaxed max-w-xl">
                    {featuresList[0].desc}
                  </p>
                  
                  {/* Stats Counter Section (GSAP Count up) */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t-2 border-dashed border-y2k-ink/15 gsap-stats-trigger">
                    <div className="text-left">
                      <div className="font-mono font-black text-lg sm:text-2xl text-y2k-ink">
                        {usersCount.toLocaleString()}+
                      </div>
                      <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">active users</div>
                    </div>
                    <div className="text-left">
                      <div className="font-mono font-black text-lg sm:text-2xl text-y2k-ink">
                        {uptimePct}%
                      </div>
                      <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">uptime node</div>
                    </div>
                    <div className="text-left">
                      <div className="font-mono font-black text-lg sm:text-2xl text-y2k-ink text-y2k-pink">
                        {vulnerabilitiesCount}
                      </div>
                      <div className="text-[10px] font-mono text-y2k-ink/45 font-bold uppercase">sec issues</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 (Single size) */}
            <div className="md:col-span-4 gsap-feature-card">
              <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2 bg-y2k-blue">
                  <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">terminal-plug.dll</span>
                  <WindowControls hideClose hideMaximize />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-black text-xl text-y2k-ink uppercase">{featuresList[1].title}</h3>
                  <p className="text-xs text-y2k-ink-muted leading-relaxed">
                    {featuresList[1].desc}
                  </p>
                  <div className="rounded border-2 border-y2k-ink bg-y2k-ink p-2.5 font-mono text-[10px] text-y2k-mint">
                    <span className="text-y2k-pink">npm</span> install -g bytebuddy
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 (Single size) */}
            <div className="md:col-span-4 gsap-feature-card">
              <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2 bg-y2k-lemon">
                  <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">visual-trail.dll</span>
                  <WindowControls hideClose hideMaximize />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-black text-xl text-y2k-ink uppercase">{featuresList[2].title}</h3>
                  <p className="text-xs text-y2k-ink-muted leading-relaxed">
                    {featuresList[2].desc}
                  </p>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-pink px-2.5 py-1 text-xs font-bold text-y2k-ink cursor-help">
                        Hover me for sparkle
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-y2k-lemon font-bold text-xs border-2 border-y2k-ink text-y2k-ink">
                      Sparkles enabled! ✨
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </div>

            {/* Feature 4 (Double size) */}
            <div className="md:col-span-8 gsap-feature-card">
              <div className="h-full rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2 bg-y2k-mint">
                  <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">perf-sys.dll</span>
                  <WindowControls hideClose hideMaximize />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-black text-xl text-y2k-ink uppercase">{featuresList[3].title}</h3>
                  <p className="text-xs text-y2k-ink-muted leading-relaxed">
                    {featuresList[3].desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="blue" className="font-bold border">RAM: &lt;16MB</Badge>
                    <Badge variant="mint" className="font-bold border">Engine: Assembly/C</Badge>
                    <Badge variant="pink" className="font-bold border">Retro: Win98 Ok</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────
            5. HOW IT WORKS SECTION (STEP SEQUENCE)
            ──────────────────────────────────────────────────────── */}
        <section id="workflow" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Badge variant="blue" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
                Workflow
              </Badge>
              <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
                Three double-clicks to deploy
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
                Simple developer-friendly process. No complex Kubernetes configurations needed.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 relative">
              {steps.map((step, idx) => (
                <div key={idx} className="relative rounded-lg border-2 border-y2k-ink bg-white p-6 shadow-[3px_3px_0px_#1b1b3a] flex flex-col justify-between space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-black text-y2k-pink">{step.num}</span>
                    <span className="font-mono text-[9px] font-black text-y2k-ink/30 uppercase">STEP</span>
                  </div>
                  <div>
                    <h3 className="font-black text-base text-y2k-ink uppercase">{step.title}</h3>
                    <p className="mt-2 text-xs text-y2k-ink-muted leading-relaxed">
                      {step.desc}
                    </p>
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

        {/* ────────────────────────────────────────────────────────
            6. SHOWCASE SECTION (TABS & PRODUCT PREVIEW)
            ──────────────────────────────────────────────────────── */}
        <section id="showcase" className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="lemon" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
              Live Showcase
            </Badge>
            <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
              Interactive Product Window
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
              Toggle tabs inside this Y2K styled window frame to preview different buddy operations.
            </p>
          </div>

          <div className="rounded-lg border-[3px] border-y2k-ink bg-white shadow-[6px_6px_0px_#1b1b3a] overflow-hidden max-w-4xl mx-auto">
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-lemon">
              <div className="flex items-center gap-2.5">
                <span className="y2k-title-dots" aria-hidden>
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                </span>
                <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-wider">
                  bytebuddy-preview-panel.exe
                </span>
              </div>
              <WindowControls hideClose hideMaximize />
            </div>

            {/* Content Body with Tabs */}
            <div className="p-4 sm:p-6 bg-y2k-panel/20">
              <Tabs defaultValue="buddy-chat" className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value="buddy-chat">
                    💬 Buddy Chat
                  </TabsTrigger>
                  <TabsTrigger value="terminal-integration">
                    💻 Terminal Link
                  </TabsTrigger>
                  <TabsTrigger value="skin-generator">
                    🎨 Skin Editor
                  </TabsTrigger>
                </TabsList>

                {/* Tab content 1 */}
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
                    <Button variant="default" size="sm" className="h-9 border-2 border-y2k-ink" onClick={() => setShowMascotChat(true)}>
                      Send
                    </Button>
                  </div>
                </TabsContent>

                {/* Tab content 2 */}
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

                {/* Tab content 3 */}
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
                    <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-pink px-3 py-1.5 text-xs font-bold text-y2k-ink cursor-pointer hover:-translate-y-0.5 transition-transform">
                      Hot Pink Skin
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-blue px-3 py-1.5 text-xs font-bold text-y2k-ink cursor-pointer hover:-translate-y-0.5 transition-transform">
                      Cyber Blue Skin
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-lemon px-3 py-1.5 text-xs font-bold text-y2k-ink cursor-pointer hover:-translate-y-0.5 transition-transform">
                      Lemon Spark Skin
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded border-2 border-y2k-ink bg-y2k-mint px-3 py-1.5 text-xs font-bold text-y2k-ink cursor-pointer hover:-translate-y-0.5 transition-transform">
                      Fresh Mint Skin
                    </span>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────
            7. PRICING SECTION (MONTHLY/YEARLY TOGGLE, 4 TIERS)
            ──────────────────────────────────────────────────────── */}
        <section id="pricing" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full gsap-pricing-trigger">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <Badge variant="mint" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
                Simple Pricing
              </Badge>
              <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
                Pick your pricing package
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
                4-tier flat model with zero hidden costs. Cancel or double-click to upgrade at any time.
              </p>

              {/* Monthly/Yearly Toggle via Tabs */}
              <div className="mt-6 flex justify-center">
                <div className="inline-flex rounded-lg border-2 border-y2k-ink p-1 bg-white">
                  <button
                    onClick={() => setPricingPeriod("monthly")}
                    className={`px-4 py-1.5 rounded text-xs font-black uppercase transition-all duration-150 ${pricingPeriod === "monthly" ? "bg-y2k-lemon border-2 border-y2k-ink text-y2k-ink" : "bg-transparent text-y2k-ink-muted"}`}
                  >
                    Monthly Billing
                  </button>
                  <button
                    onClick={() => setPricingPeriod("yearly")}
                    className={`px-4 py-1.5 rounded text-xs font-black uppercase transition-all duration-150 ${pricingPeriod === "yearly" ? "bg-y2k-lemon border-2 border-y2k-ink text-y2k-ink" : "bg-transparent text-y2k-ink-muted"}`}
                  >
                    Yearly (-20%)
                  </button>
                </div>
              </div>
            </div>

            {/* 4-tier pricing grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
              {pricingTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`gsap-pricing-card rounded-lg border-2 border-y2k-ink bg-white overflow-hidden shadow-[4px_4px_0px_#1b1b3a] flex flex-col justify-between relative transition-transform hover:-translate-y-0.5 duration-150 ${tier.popular ? "border-[3px] scale-[1.02] z-10 shadow-[6px_6px_0px_#1b1b3a]" : ""}`}
                >
                  {/* Title Bar */}
                  <div
                    className="flex items-center justify-between border-b-2 border-y2k-ink px-4 py-2"
                    style={{ background: tier.accentColor }}
                  >
                    <span className="font-mono text-[9px] font-black text-y2k-ink uppercase">{tier.name.toLowerCase().replace(/\s+/g, "-")}.cfg</span>
                    <WindowControls hideClose hideMaximize />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    {/* Header info */}
                    <div>
                      <h3 className="font-black text-lg text-y2k-ink uppercase">{tier.name}</h3>
                      <p className="mt-1 text-[11px] text-y2k-ink-muted leading-snug">{tier.desc}</p>
                      
                      {/* Price display */}
                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="font-mono font-black text-3xl text-y2k-ink">
                          {pricingPeriod === "monthly" ? tier.priceMonthly : tier.priceYearly}
                        </span>
                        <span className="font-mono text-[10px] text-y2k-ink/50 font-bold uppercase">
                          / {pricingPeriod === "monthly" ? "mo" : "yr"}
                        </span>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-2.5 border-t border-dashed border-y2k-ink/10 pt-4">
                      {tier.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-y2k-ink">
                          <CheckCircle2 className="size-4 text-y2k-ink shrink-0 mt-0.5" style={{ fill: tier.accentColor }} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="pt-2">
                      <Button
                        variant={tier.popular ? "default" : "outline"}
                        className="w-full h-9 text-xs font-black border-2 border-y2k-ink"
                        onClick={() => setShowNewsletterModal(true)}
                      >
                        {tier.buttonText}
                      </Button>
                    </div>
                  </div>

                  {/* Popular tag overlay */}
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

        {/* ────────────────────────────────────────────────────────
            8. TESTIMONIALS SECTION
            ──────────────────────────────────────────────────────── */}
        <section className="py-14 sm:py-20 px-4 max-w-6xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="pink" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
              User Proofs
            </Badge>
            <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
              Loved by digital archaeologists
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
              Don&apos;t just take our fiktif mascot&apos;s word. See what our actual retro developers think.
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

        {/* ────────────────────────────────────────────────────────
            9. FAQ SECTION (ACCORDION)
            ──────────────────────────────────────────────────────── */}
        <section id="faq" className="bg-y2k-panel/30 border-y-[3px] border-y2k-ink py-14 sm:py-20 px-4 w-full">
          <div className="max-w-3xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <Badge variant="blue" size="sm" className="font-black uppercase tracking-wider text-[10px] mb-3">
                FAQ Support
              </Badge>
              <h2 className="font-black text-3xl sm:text-4xl text-y2k-ink uppercase tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((faq, idx) => (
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

        {/* ────────────────────────────────────────────────────────
            10. CTA BANNER (NEWSLETTER FORM)
            ──────────────────────────────────────────────────────── */}
        <section className="py-14 sm:py-20 px-4 max-w-4xl mx-auto w-full">
          <div className="rounded-lg border-[3px] border-y2k-ink bg-white overflow-hidden shadow-[6px_6px_0px_#1b1b3a]">
            {/* Title Bar */}
            <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-4 py-2.5 bg-y2k-pink">
              <div className="flex items-center gap-2.5">
                <span className="y2k-title-dots" aria-hidden>
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                  <span className="rounded-full size-2 bg-y2k-ink" />
                </span>
                <span className="font-mono text-[10px] font-black text-y2k-ink uppercase tracking-wider">
                  newsletter-signup.exe
                </span>
              </div>
              <WindowControls hideClose hideMaximize />
            </div>

            {/* Newsletter form body */}
            <div className="p-6 sm:p-10 text-center space-y-6 bg-y2k-panel/10">
              <div className="max-w-xl mx-auto space-y-3">
                <h3 className="font-black text-2xl sm:text-3xl text-y2k-ink uppercase tracking-tight">
                  Join the pixel newsletter
                </h3>
                <p className="text-xs sm:text-sm text-y2k-ink-muted leading-relaxed">
                  Get monthly updates, retro mascot skins, and new components. Zero spam, unsubscribe in one click.
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5">
                <Input
                  type="email"
                  placeholder="Enter your retro email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="flex-1 h-10 border-2 border-y2k-ink bg-white text-xs font-semibold px-4 placeholder:text-y2k-ink/40"
                />
                <Button type="submit" variant="default" className="h-10 text-xs font-black border-2 border-y2k-ink px-6 shrink-0">
                  <Send className="size-3.5 mr-1" />
                  Subscribe Now
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────
            11. FOOTER SECTION
            ──────────────────────────────────────────────────────── */}
        <footer className="border-t-[3px] border-y2k-ink bg-white py-10 px-4 w-full">
          <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-left">
            {/* Mascot description column */}
            <div className="space-y-4 sm:col-span-2">
              <div className="flex items-center gap-2 font-mono">
                <span className="flex size-7 items-center justify-center rounded border-2 border-y2k-ink bg-y2k-pink text-y2k-ink font-black text-xs leading-none">
                  🤖
                </span>
                <span className="font-black text-sm tracking-tighter text-y2k-ink uppercase">
                  ByteBuddy
                </span>
              </div>
              <p className="text-xs text-y2k-ink-muted leading-relaxed max-w-sm">
                A fiktif Y2K desktop buddy assistant designed to showcase components and design patterns for the y2k-ui component library.
              </p>
              <div className="flex gap-2">
                <Badge variant="mint" className="font-black border">LICENSE: MIT</Badge>
                <Badge variant="lemon" className="font-black border">VERSION: v1.0.2</Badge>
              </div>
            </div>

            {/* Links columns */}
            <div className="space-y-3">
              <h4 className="font-black text-xs text-y2k-ink uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-xs font-bold text-y2k-ink/60">
                <li><Link href="#features" className="hover:text-y2k-pink transition-colors">Features</Link></li>
                <li><Link href="#workflow" className="hover:text-y2k-pink transition-colors">Workflow</Link></li>
                <li><Link href="#pricing" className="hover:text-y2k-pink transition-colors">Pricing</Link></li>
              </ul>
            </div>

            {/* Maker credit column */}
            <div className="space-y-3">
              <h4 className="font-black text-xs text-y2k-ink uppercase tracking-wider">Design library</h4>
              <ul className="space-y-2 text-xs font-bold text-y2k-ink/60">
                <li><a href="https://y2k-ui.web.id" target="_blank" rel="noreferrer" className="hover:text-y2k-pink transition-colors">Main Website</a></li>
                <li><a href="https://github.com/MuhamadZafarSyah/y2k-ui" target="_blank" rel="noreferrer" className="hover:text-y2k-pink transition-colors">GitHub Repo</a></li>
                <li className="pt-2">
                  <Badge variant="pink" className="font-black text-[9px] tracking-wide border">
                    MADE WITH Y2K UI
                  </Badge>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-8 pt-6 border-t-2 border-dashed border-y2k-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-y2k-ink/40 font-bold uppercase">
            <span>© 2026 ByteBuddy AI Inc. All rights reserved.</span>
            <span>designed under opencode hallmark design rules.</span>
          </div>
        </footer>

        {/* ────────────────────────────────────────────────────────
            EASTER EGG: FLOATING CHAT WIDGET
            ──────────────────────────────────────────────────────── */}
        <div className="fixed bottom-4 right-4 z-50">
          {!showMascotChat ? (
            <button
              onClick={() => setShowMascotChat(true)}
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
              {/* Chat Title bar */}
              <div className="flex items-center justify-between border-b-[3px] border-y2k-ink px-3 py-1.5 bg-y2k-pink">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">🤖</span>
                  <span className="font-mono text-[10px] font-black text-y2k-ink uppercase">ByteBuddy v1.0</span>
                </div>
                <WindowControls hideMinimize hideMaximize onClose={() => setShowMascotChat(false)} />
              </div>

              {/* Chat Messages */}
              <div className="h-48 overflow-y-auto p-3 bg-y2k-panel/10 space-y-2.5 font-mono text-[10px]">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded border-2 border-y2k-ink p-2 ${msg.sender === "user" ? "bg-y2k-lemon text-y2k-ink" : "bg-white text-y2k-ink"}`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSubmit} className="flex border-t-2 border-y2k-ink p-2 gap-1.5 bg-y2k-panel/15">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 h-7 text-[10px] border-2 bg-white"
                />
                <Button type="submit" variant="default" className="h-7 text-[9px] font-black border-2 border-y2k-ink px-3">
                  Send
                </Button>
              </form>
            </div>
          )}
        </div>

        {/* ────────────────────────────────────────────────────────
            NEWSLETTER MODAL DIALOG
            ──────────────────────────────────────────────────────── */}
        <Dialog open={showNewsletterModal} onOpenChange={setShowNewsletterModal}>
          <DialogContent title="Registration Successful" className="max-w-xs">
            <div className="text-center space-y-4">
              <div className="text-4xl">🎉</div>
              <DialogTitle className="font-black text-sm uppercase text-y2k-ink text-center">
                Welcome to ByteBuddy!
              </DialogTitle>
              <DialogDescription className="text-xs text-y2k-ink-muted text-center">
                You have successfully subscribed to our fiktif Y2K newsletter. Look out for code drops in your inbox!
              </DialogDescription>
              <div className="pt-2">
                <Button variant="default" className="w-full h-8 text-xs font-black border-2 border-y2k-ink" onClick={() => setShowNewsletterModal(false)}>
                  Cool, thanks!
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}

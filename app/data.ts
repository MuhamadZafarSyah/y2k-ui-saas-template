// ────────────────────────────────────────────────────────
// DATA FILE — Edit this file to customize all content
// ────────────────────────────────────────────────────────
import type { ReactNode } from "react"

// ── Navbar ──
export interface NavLink {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const navbarBrand = {
  logo: "🤖",
  name: "ByteBuddy",
  version: "V1.0",
  ctaLabel: "Install Now",
  ctaHref: "#pricing",
}

// ── Hero ──
export const heroData = {
  badge: "ByteBuddy AI Assistant",
  headline: "Meet your AI",
  highlight: "desktop buddy",
  description:
    "The retro-flavored virtual assistant designed to live right inside your app framework. Built to package code prompts, terminal outputs, and system tasks in desktop windows.",
  primaryCta: { label: "Download Installer", href: "#pricing" },
  secondaryCta: { label: "Live Demo", href: "#showcase" },
  socialProof: "Trusted by 10,000+ software curators",
  mockup: {
    title: "bytebuddy-setup.exe",
    appName: "ByteBuddy Assistant",
    version: "Release v1.0.2 (MIT License)",
    terminalLines: [
      "ByteBuddy: > Hello Zafar!",
      "ByteBuddy: > Desktop client ready.",
      "ByteBuddy: > Ready to assist with SaaS coding...",
    ],
    warning: "⚠️ warning: highly addictive retro buddy assistant",
  },
}

// ── Logo Cloud / Marquee ──
export const retroPartners = [
  "Netscape Navigator",
  "ICQ Chat client",
  "AltaVista Search",
  "Winamp Player",
  "Napster Share",
  "WebCrawler Bot",
  "Geocities Builder",
  "Lycos Search",
]

export const logoCloudLabel = "trusted by retro corporations"

// ── Features ──
export interface FeatureItem {
  title: string
  badge: string
  desc: string
  color: string
  terminalCode?: string
  tooltip?: string
  specs?: string[]
  stats?: { label: string; value: number; suffix: string; highlight?: boolean }[]
}

export const featuresData = {
  badge: "App Features",
  headline: "Bento boxes full of retro features",
  subtext: "No generic cards. We pack features in flat windows decorated with nostalgic tokens.",
}

export const featuresList: FeatureItem[] = [
  {
    title: "Instant Desktop Assistant",
    badge: "v1.0",
    desc: "ByteBuddy sits directly on your desktop window as an active agent, assisting you with coding, writing, and retro gaming.",
    color: "var(--y2k-pink)",
    stats: [
      { label: "active users", value: 12540, suffix: "+" },
      { label: "uptime node", value: 99.98, suffix: "%" },
      { label: "sec issues", value: 0, suffix: "", highlight: true },
    ],
  },
  {
    title: "Context-Aware Coding",
    badge: "SMART",
    desc: "Plugs directly into your terminal environment to explain errors, write scripts, and refactor code, using the classic terminal styling.",
    color: "var(--y2k-blue)",
    terminalCode: "npm install -g bytebuddy",
  },
  {
    title: "Sparkle Cursor & Effects",
    badge: "FUN",
    desc: "Every answer from ByteBuddy is decorated with sparkle trails, pixel bubbles, and nostalgic retro sounds (which you can toggle).",
    color: "var(--y2k-lemon)",
    tooltip: "Sparkles enabled! ✨",
  },
  {
    title: "Ultra-Lightweight Engine",
    badge: "FAST",
    desc: "Requires less than 16MB of RAM. Runs flawlessly on modern machines or retro machines running Windows 98/2000.",
    color: "var(--y2k-mint)",
    specs: ["RAM: <16MB", "Engine: Assembly/C", "Retro: Win98 Ok"],
  },
]

// ── Workflow / Steps ──
export interface StepItem {
  num: string
  title: string
  desc: string
}

export const workflowData = {
  badge: "Workflow",
  headline: "Three double-clicks to deploy",
  subtext: "Simple developer-friendly process. No complex Kubernetes configurations needed.",
}

export const steps: StepItem[] = [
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
    desc: "Run 'npm run dev' to spin up the local server, then customize the copy and colors in app/data.ts.",
  },
]

// ── Showcase / Tabs ──
export interface ShowcaseTab {
  value: string
  label: string
  content: ReactNode
}

export const showcaseData = {
  badge: "Live Showcase",
  headline: "Interactive Product Window",
  subtext: "Toggle tabs inside this Y2K styled window frame to preview different buddy operations.",
  windowTitle: "bytebuddy-preview-panel.exe",
}

// ── Pricing ──
export interface PricingTier {
  name: string
  priceMonthly: string
  priceYearly: string
  desc: string
  features: string[]
  accentColor: string
  buttonText: string
  popular?: boolean
}

export const pricingData = {
  badge: "Simple Pricing",
  headline: "Pick your pricing package",
  subtext: "4-tier flat model with zero hidden costs. Cancel or double-click to upgrade at any time.",
  monthlyLabel: "Monthly Billing",
  yearlyLabel: "Yearly (-20%)",
}

export const pricingTiers: PricingTier[] = [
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

// ── Testimonials ──
export interface Testimonial {
  name: string
  handle: string
  avatar: string
  quote: string
  badge: string
  color: string
}

export const testimonialsData = {
  badge: "User Proofs",
  headline: "Loved by digital archaeologists",
  subtext: "Don't just take our fiktif mascot's word. See what our actual retro developers think.",
}

export const testimonials: Testimonial[] = [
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

// ── FAQ ──
export interface FAQItem {
  q: string
  a: string
}

export const faqData = {
  badge: "FAQ Support",
  headline: "Frequently Asked Questions",
}

export const faqItems: FAQItem[] = [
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

// ── Newsletter ──
export const newsletterData = {
  windowTitle: "newsletter-signup.exe",
  headline: "Join the pixel newsletter",
  subtext:
    "Get monthly updates, retro mascot skins, and new components. Zero spam, unsubscribe in one click.",
  placeholder: "Enter your retro email address...",
  buttonLabel: "Subscribe Now",
}

// ── Modal ──
export const modalData = {
  emoji: "🎉",
  title: "Welcome to ByteBuddy!",
  description:
    "You have successfully subscribed to our fiktif Y2K newsletter. Look out for code drops in your inbox!",
  buttonLabel: "Cool, thanks!",
}

// ── Footer ──
export const footerData = {
  brand: {
    logo: "🤖",
    name: "ByteBuddy",
  },
  description:
    "A fiktif Y2K desktop buddy assistant designed to showcase components and design patterns for the y2k-ui component library.",
  badges: ["LICENSE: MIT", "VERSION: v1.0.2"],
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Workflow", href: "#workflow" },
        { label: "Pricing", href: "#pricing" },
      ],
    },
    {
      title: "Design library",
      links: [
        { label: "Main Website", href: "https://y2k-ui.web.id" },
        { label: "GitHub Repo", href: "https://github.com/MuhamadZafarSyah/y2k-ui" },
        { label: "", href: "", badge: "MADE WITH Y2K UI" },
      ],
    },
  ],
  copyright: "© 2026 ByteBuddy AI Inc. All rights reserved.",
  credit: "designed under opencode hallmark design rules.",
}

// ── Chat Widget ──
export const chatData = {
  welcomeMessage: "Hello! I am ByteBuddy v1.0. Ask me anything about this template!",
  placeholder: "Ask a question...",
  sendLabel: "Send",
  title: "ByteBuddy v1.0",
}

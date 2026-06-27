"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TooltipProvider } from "@/components/ui/tooltip"

// ── Data ──
import {
  navLinks,
  navbarBrand,
  heroData,
  logoCloudLabel,
  retroPartners,
  featuresData,
  featuresList,
  workflowData,
  steps,
  showcaseData,
  pricingData,
  pricingTiers,
  testimonialsData,
  testimonials,
  faqData,
  faqItems,
  newsletterData,
  modalData,
  footerData,
  chatData,
} from "@/app/data"

// ── Sections ──
import { Navbar } from "@/components/sections/navbar"
import { HeroSection } from "@/components/sections/hero-section"
import { LogoCloud } from "@/components/sections/logo-cloud"
import { FeaturesSection } from "@/components/sections/features-section"
import { WorkflowSection } from "@/components/sections/workflow-section"
import { ShowcaseSection } from "@/components/sections/showcase-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { FAQSection } from "@/components/sections/faq-section"
import { NewsletterSection } from "@/components/sections/newsletter-section"
import { Footer } from "@/components/sections/footer"
import { ChatWidget } from "@/components/sections/chat-widget"
import { NewsletterModal } from "@/components/sections/newsletter-modal"

// ── GSAP registration ──
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

function CheckerBackground() {
  return (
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
  )
}

export default function Home() {
  const [showNewsletterModal, setShowNewsletterModal] = useState(false)
  const [usersCount, setUsersCount] = useState(0)
  const [uptimePct, setUptimePct] = useState(0)
  const [vulnerabilitiesCount, setVulnerabilitiesCount] = useState(0)

  useEffect(() => {
    if (typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(
        ".gsap-hero-animate",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power2.out" }
      )

      ScrollTrigger.create({
        trigger: ".gsap-stats-trigger",
        start: "top 80%",
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: 12540,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () { setUsersCount(Math.floor(this.targets()[0].val)) }
          })
          gsap.to({ val: 0 }, {
            val: 99.98,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () { setUptimePct(parseFloat(this.targets()[0].val.toFixed(2))) }
          })
          gsap.to({ val: 0 }, {
            val: 0,
            duration: 1.5,
            ease: "power1.out",
            onUpdate: function () { setVulnerabilitiesCount(Math.floor(this.targets()[0].val)) }
          })
        }
      })

      gsap.fromTo(
        ".gsap-feature-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: ".gsap-features-trigger", start: "top 75%" }
        }
      )

      gsap.fromTo(
        ".gsap-pricing-card",
        { opacity: 0, scale: 0.95, y: 20 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "power2.out",
          scrollTrigger: { trigger: ".gsap-pricing-trigger", start: "top 75%" }
        }
      )
    } else {
      setUsersCount(12540)
      setUptimePct(99.98)
      setVulnerabilitiesCount(0)
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const handleNewsletterSubmit = () => {
    setShowNewsletterModal(true)
  }

  return (
    <TooltipProvider>
      <div className="relative min-h-screen flex flex-col selection:bg-y2k-pink selection:text-y2k-ink bg-background font-sans overflow-x-hidden">
        <CheckerBackground />

        {/* ── 1. Navbar ── */}
        <Navbar brand={navbarBrand} links={navLinks} />

        {/* ── 2. Hero ── */}
        <HeroSection data={heroData} onOpenChat={() => {}} />

        {/* ── 3. Logo Cloud ── */}
        <LogoCloud label={logoCloudLabel} partners={retroPartners} />

        {/* ── 4. Features ── */}
        <FeaturesSection
          badge={featuresData.badge}
          headline={featuresData.headline}
          subtext={featuresData.subtext}
          items={featuresList}
          stats={{ users: usersCount, uptime: uptimePct, vulnerabilities: vulnerabilitiesCount }}
        />

        {/* ── 5. Workflow ── */}
        <WorkflowSection
          badge={workflowData.badge}
          headline={workflowData.headline}
          subtext={workflowData.subtext}
          steps={steps}
        />

        {/* ── 6. Showcase ── */}
        <ShowcaseSection
          badge={showcaseData.badge}
          headline={showcaseData.headline}
          subtext={showcaseData.subtext}
          windowTitle={showcaseData.windowTitle}
          onOpenChat={() => {}}
        />

        {/* ── 7. Pricing ── */}
        <PricingSection
          badge={pricingData.badge}
          headline={pricingData.headline}
          subtext={pricingData.subtext}
          monthlyLabel={pricingData.monthlyLabel}
          yearlyLabel={pricingData.yearlyLabel}
          tiers={pricingTiers}
          onSelect={() => setShowNewsletterModal(true)}
        />

        {/* ── 8. Testimonials ── */}
        <TestimonialsSection
          badge={testimonialsData.badge}
          headline={testimonialsData.headline}
          subtext={testimonialsData.subtext}
          testimonials={testimonials}
        />

        {/* ── 9. FAQ ── */}
        <FAQSection badge={faqData.badge} headline={faqData.headline} items={faqItems} />

        {/* ── 10. Newsletter ── */}
        <NewsletterSection
          windowTitle={newsletterData.windowTitle}
          headline={newsletterData.headline}
          subtext={newsletterData.subtext}
          placeholder={newsletterData.placeholder}
          buttonLabel={newsletterData.buttonLabel}
          onSubmit={handleNewsletterSubmit}
        />

        {/* ── 11. Footer ── */}
        <Footer
          brand={footerData.brand}
          description={footerData.description}
          badges={footerData.badges}
          columns={footerData.columns}
          copyright={footerData.copyright}
          credit={footerData.credit}
        />

        {/* ── Chat Widget ── */}
        <ChatWidget
          welcomeMessage={chatData.welcomeMessage}
          placeholder={chatData.placeholder}
          sendLabel={chatData.sendLabel}
          title={chatData.title}
        />

        {/* ── Modal ── */}
        <NewsletterModal
          open={showNewsletterModal}
          onOpenChange={setShowNewsletterModal}
          emoji={modalData.emoji}
          title={modalData.title}
          description={modalData.description}
          buttonLabel={modalData.buttonLabel}
        />
      </div>
    </TooltipProvider>
  )
}

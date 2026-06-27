"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Menu, X } from "lucide-react"
import { useState } from "react"
import type { NavLink } from "@/app/data"

interface NavbarProps {
  brand: { logo: string; name: string; version: string; ctaLabel: string; ctaHref: string }
  links: NavLink[]
}

export function Navbar({ brand, links }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 w-full border-b-[3px] border-y2k-ink bg-white/95 backdrop-blur-[2px]">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2 font-mono group">
          <span className="flex size-7 items-center justify-center rounded border-2 border-y2k-ink bg-y2k-pink text-y2k-ink font-black text-xs leading-none shadow-[2px_2px_0px_#1b1b3a] group-hover:bg-y2k-lemon transition-colors">
            {brand.logo}
          </span>
          <span className="font-black text-sm tracking-tighter text-y2k-ink uppercase flex items-center gap-1.5">
            {brand.name}
            <Badge variant="mint" size="sm" className="font-black text-[8px] py-0 px-1 tracking-wider h-4 border">
              {brand.version}
            </Badge>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-black text-y2k-ink uppercase hover:text-y2k-pink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href={brand.ctaHref}>
            <Button variant="default" size="sm" className="h-8 text-xs font-black border-2 border-y2k-ink">
              <Download className="size-3.5" />
              {brand.ctaLabel}
            </Button>
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden size-8 items-center justify-center rounded border-2 border-y2k-ink bg-white active:bg-y2k-panel"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-y2k-ink bg-white p-4 space-y-4 flex flex-col">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-black text-y2k-ink uppercase py-2 border-b border-y2k-ink/10"
            >
              {link.label}
            </Link>
          ))}
          <a href={brand.ctaHref} onClick={() => setMobileMenuOpen(false)}>
            <Button variant="default" size="sm" className="w-full text-xs font-black border-2 border-y2k-ink py-2">
              <Download className="size-3.5 mr-1" />
              {brand.ctaLabel}
            </Button>
          </a>
        </div>
      )}
    </nav>
  )
}

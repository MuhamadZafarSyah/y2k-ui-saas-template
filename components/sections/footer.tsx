import Link from "next/link"
import { Badge } from "@/components/ui/badge"

interface FooterLink {
  label: string
  href: string
  badge?: string
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

interface FooterProps {
  brand: { logo: string; name: string }
  description: string
  badges: string[]
  columns: FooterColumn[]
  copyright: string
  credit: string
}

export function Footer({ brand, description, badges, columns, copyright, credit }: FooterProps) {
  return (
    <footer className="border-t-[3px] border-y2k-ink bg-white py-10 px-4 w-full">
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4 text-left">
        <div className="space-y-4 sm:col-span-2">
          <div className="flex items-center gap-2 font-mono">
            <span className="flex size-7 items-center justify-center rounded border-2 border-y2k-ink bg-y2k-pink text-y2k-ink font-black text-xs leading-none">
              {brand.logo}
            </span>
            <span className="font-black text-sm tracking-tighter text-y2k-ink uppercase">
              {brand.name}
            </span>
          </div>
          <p className="text-xs text-y2k-ink-muted leading-relaxed max-w-sm">
            {description}
          </p>
          <div className="flex gap-2">
            {badges.map((b, i) => (
              <Badge key={i} variant={i === 0 ? "mint" : "lemon"} className="font-black border">{b}</Badge>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="space-y-3">
            <h4 className="font-black text-xs text-y2k-ink uppercase tracking-wider">{col.title}</h4>
            <ul className="space-y-2 text-xs font-bold text-y2k-ink/60">
              {col.links.map((link, j) => (
                <li key={j}>
                  {link.badge ? (
                    <Badge variant="pink" className="font-black text-[9px] tracking-wide border">
                      {link.badge}
                    </Badge>
                  ) : link.href.startsWith("http") ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-y2k-pink transition-colors">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-y2k-pink transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t-2 border-dashed border-y2k-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-y2k-ink/40 font-bold uppercase">
        <span>{copyright}</span>
        <span>{credit}</span>
      </div>
    </footer>
  )
}

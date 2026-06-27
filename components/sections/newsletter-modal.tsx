"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"

interface NewsletterModalProps {
  open: boolean
  onOpenChange: (v: boolean) => void
  emoji: string
  title: string
  description: string
  buttonLabel: string
}

export function NewsletterModal({ open, onOpenChange, emoji, title, description, buttonLabel }: NewsletterModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={title} className="max-w-xs">
        <div className="text-center space-y-4">
          <div className="text-4xl">{emoji}</div>
          <DialogTitle className="font-black text-sm uppercase text-y2k-ink text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs text-y2k-ink-muted text-center">
            {description}
          </DialogDescription>
          <div className="pt-2">
            <Button
              variant="default"
              className="w-full h-8 text-xs font-black border-2 border-y2k-ink"
              onClick={() => onOpenChange(false)}
            >
              {buttonLabel}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

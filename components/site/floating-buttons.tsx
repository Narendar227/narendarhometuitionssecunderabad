'use client'

import { useEffect, useState } from 'react'

export function FloatingButtons() {
  const [overlapsFormControl, setOverlapsFormControl] = useState(false)

  useEffect(() => {
    const updateVisibility = () => {
      const button = document.querySelector('[data-whatsapp-fab]')
      if (!button) return

      const buttonRect = button.getBoundingClientRect()
      const formControls = document.querySelectorAll<HTMLElement>(
        'input, select, textarea, button[type="submit"]',
      )
      const overlaps = Array.from(formControls).some((control) => {
        const rect = control.getBoundingClientRect()
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.left < buttonRect.right &&
          rect.right > buttonRect.left &&
          rect.top < buttonRect.bottom &&
          rect.bottom > buttonRect.top
        )
      })

      setOverlapsFormControl(overlaps)
    }

    updateVisibility()
    const handleScroll = () => window.requestAnimationFrame(updateVisibility)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateVisibility)

    const observer = new MutationObserver(updateVisibility)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateVisibility)
      observer.disconnect()
    }
  }, [])

  return (
    <a
      data-whatsapp-fab
      href="https://wa.me/916304079622"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Narendar Home Tuitions on WhatsApp"
      aria-hidden={overlapsFormControl}
      tabIndex={overlapsFormControl ? -1 : 0}
      className={`${overlapsFormControl ? 'invisible pointer-events-none' : ''} fixed bottom-20 right-4 z-50 flex size-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6 sm:size-14`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-current">
        <path d="M12.04 2a9.91 9.91 0 0 0-8.48 15.04L2.2 22l5.1-1.34A9.96 9.96 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3 .79.8-2.93-.2-.31A8.08 8.08 0 1 1 12.04 20.1Zm4.44-6.06c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.23-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.18-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.39.52.58.18 1.1.15 1.51.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    </a>
  )
}

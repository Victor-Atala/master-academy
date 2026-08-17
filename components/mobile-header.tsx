'use client'

import { useState } from 'react'
import { Bell, GraduationCap, Menu, User, X } from 'lucide-react'

const navLinks = ['Inicio', 'Categorías', 'Padrón', 'Mi cuenta', 'Soporte']

export function MobileHeader({ onBack }: { onBack?: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-base font-extrabold tracking-tight text-slate-900">
            Master<span className="text-primary">Academy</span>
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-600 active:bg-slate-100"
            aria-label="Notificaciones"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 active:bg-slate-100"
            aria-label="Perfil"
          >
            <User className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-900 active:bg-slate-100"
            aria-label="Menú"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Slide-down drawer */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <nav className="min-h-0">
          <ul className="border-t border-slate-100 bg-white px-4 py-2">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-700 active:bg-slate-100"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

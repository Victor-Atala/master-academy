'use client'

import { Home, LayoutGrid, ShieldCheck, UserCircle } from 'lucide-react'
import type { Screen } from './demo-shell'

const tabs: { id: Screen; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'categories', label: 'Categorías', icon: LayoutGrid },
  { id: 'registry', label: 'Padrón', icon: ShieldCheck },
  { id: 'auth', label: 'Cuenta', icon: UserCircle },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: Screen
  onChange: (screen: Screen) => void
}) {
  return (
    <nav className="sticky bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur">
      <ul className="flex items-stretch justify-around px-2 pb-2 pt-1.5">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          const Icon = tab.icon
          return (
            <li key={tab.id} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex min-h-[52px] w-full flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors"
              >
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    isActive ? 'text-primary' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[10px] font-semibold transition-colors ${
                    isActive ? 'text-primary' : 'text-slate-400'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

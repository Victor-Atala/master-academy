'use client'

import type { ReactNode } from 'react'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      {/* Device bezel */}
      <div className="relative overflow-hidden rounded-[2.75rem] border-[10px] border-slate-900 bg-white shadow-2xl shadow-slate-900/30">
        {/* Status bar */}
        <div className="relative z-30 flex items-center justify-between bg-white px-6 pb-1 pt-3 text-[11px] font-semibold text-slate-900">
          <span>9:41</span>
          {/* Notch */}
          <div className="absolute left-1/2 top-0 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-slate-900" />
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-4 rounded-[2px] border border-slate-900" />
            <span className="inline-block h-2.5 w-1.5 rounded-[1px] bg-slate-900" />
            <span className="inline-block h-2.5 w-3 rounded-[2px] border border-slate-900" />
          </div>
        </div>

        {/* Scrollable viewport */}
        <div className="relative h-[720px] overflow-y-auto overflow-x-hidden bg-slate-50">
          {children}
        </div>
      </div>
    </div>
  )
}

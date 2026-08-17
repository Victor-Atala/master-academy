'use client'

import { useState } from 'react'
import { PhoneFrame } from './phone-frame'
import { MobileHeader } from './mobile-header'
import { BottomNav } from './bottom-nav'
import { HomeScreen } from './screens/home-screen'
import { CourseDetailScreen } from './screens/course-detail-screen'
import { CategoriesScreen } from './screens/categories-screen'
import { RegistryScreen } from './screens/registry-screen'
import { AuthScreen } from './screens/auth-screen'
import { courses } from '@/lib/data'
import type { Course } from '@/lib/data'

export type Screen = 'home' | 'detail' | 'categories' | 'registry' | 'auth'

const switcherTabs: { id: Screen; label: string }[] = [
  { id: 'home', label: 'Inicio' },
  { id: 'detail', label: 'Detalle de curso' },
  { id: 'categories', label: 'Categorías' },
  { id: 'registry', label: 'Padrón' },
  { id: 'auth', label: 'Login / Registro' },
]

export function DemoShell() {
  const [screen, setScreen] = useState<Screen>('home')
  const [activeCourse, setActiveCourse] = useState<Course>(courses[1])

  function openCourse(course: Course) {
    setActiveCourse(course)
    setScreen('detail')
  }

  // Course detail is a full-bleed screen (its own back button + buy bar)
  const isDetail = screen === 'detail'
  // Bottom nav highlights: detail maps to home
  const navActive: Screen = isDetail ? 'home' : screen

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        {/* Title + screen switcher */}
        <div className="mb-6 text-center">
          <h1 className="text-lg font-extrabold text-slate-900">
            MasterAcademy · Prototipo móvil
          </h1>
          <p className="text-xs text-slate-500">
            Selecciona una pantalla para previsualizar
          </p>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {switcherTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                screen === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Device */}
        <PhoneFrame>
          <div className="flex min-h-full flex-col">
            {!isDetail && <MobileHeader />}

            <div className="flex-1">
              {screen === 'home' && <HomeScreen onOpenCourse={openCourse} />}
              {screen === 'detail' && (
                <CourseDetailScreen
                  course={activeCourse}
                  onBack={() => setScreen('home')}
                />
              )}
              {screen === 'categories' && (
                <CategoriesScreen onOpenCourse={openCourse} />
              )}
              {screen === 'registry' && <RegistryScreen />}
              {screen === 'auth' && <AuthScreen />}
            </div>

            {!isDetail && (
              <BottomNav
                active={navActive}
                onChange={(s) => setScreen(s)}
              />
            )}
          </div>
        </PhoneFrame>

        <p className="mt-6 text-center text-[11px] text-slate-400">
          Toca las tarjetas de curso para abrir el detalle · Optimizado para
          360–390px
        </p>
      </div>
    </main>
  )
}

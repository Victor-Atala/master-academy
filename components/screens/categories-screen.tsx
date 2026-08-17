'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { categories, courses } from '@/lib/data'
import { CourseCard } from '@/components/course-card'
import type { Course } from '@/lib/data'

export function CategoriesScreen({
  onOpenCourse,
}: {
  onOpenCourse: (course: Course) => void
}) {
  const [active, setActive] = useState<string>('Todas')

  const chips = ['Todas', ...categories.map((c) => c.name)]
  const filtered =
    active === 'Todas'
      ? courses
      : courses.filter((c) => c.category === active)

  return (
    <div className="pb-6">
      {/* Search bar */}
      <div className="sticky top-0 z-10 bg-slate-50 px-5 pb-3 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="search"
              placeholder="Buscar cursos..."
              className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground active:scale-95"
            aria-label="Filtros"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {chips.map((chip) => {
          const isActive = active === chip
          return (
            <button
              key={chip}
              type="button"
              onClick={() => setActive(chip)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              {chip}
            </button>
          )
        })}
      </div>

      {/* Results */}
      <div className="px-5 pt-1">
        <p className="mb-3 text-xs font-medium text-slate-400">
          {filtered.length} cursos encontrados
        </p>
        <div className="space-y-3">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              variant="list"
              onClick={() => onOpenCourse(course)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

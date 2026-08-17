'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowLeft,
  Award,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Clock,
  FileVideo,
  Lock,
  Layers,
  ListChecks,
  PlayCircle,
  Star,
  Users,
} from 'lucide-react'
import { curriculum } from '@/lib/data'
import type { Course } from '@/lib/data'

const tabs = ['Visión general', 'Temario', 'Instructor'] as const
type Tab = (typeof tabs)[number]

const highlights = [
  { icon: Award, label: 'Certificado oficial al finalizar' },
  { icon: FileVideo, label: 'Video en calidad HD' },
  { icon: ListChecks, label: 'Cuestionarios de evaluación' },
]

export function CourseDetailScreen({
  course,
  onBack,
}: {
  course: Course
  onBack: () => void
}) {
  const [tab, setTab] = useState<Tab>('Visión general')
  const [openModule, setOpenModule] = useState<number>(0)

  return (
    <div className="relative flex min-h-full flex-col">
      {/* Header image */}
      <div className="relative h-52 w-full shrink-0 bg-slate-800">
        <Image src={course.thumbnail} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-slate-900/10" />
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow active:scale-95"
          aria-label="Regresar"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="absolute inset-x-4 bottom-4 text-white">
          <div className="mb-1 flex items-center gap-1 text-[11px] text-slate-200">
            <span>Cursos</span>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-primary-foreground">
              {course.category}
            </span>
          </div>
          <h1 className="text-lg font-extrabold leading-snug text-balance">
            {course.title}
          </h1>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-100 bg-white px-5 py-3 text-xs text-slate-600">
        <span className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-bold text-slate-900">{course.rating}</span>
          <span className="text-slate-400">({course.reviews})</span>
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-4 w-4 text-slate-400" />
          {course.students.toLocaleString('es-MX')} alumnos
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-4 w-4 text-slate-400" />
          {course.hours}h
        </span>
        <span className="flex items-center gap-1">
          <Layers className="h-4 w-4 text-slate-400" />
          {course.modules} módulos
        </span>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 flex border-b border-slate-200 bg-white">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`relative flex-1 py-3 text-xs font-bold transition-colors ${
              tab === t ? 'text-primary' : 'text-slate-500'
            }`}
          >
            {t}
            {tab === t && (
              <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 px-5 py-4 pb-28">
        {tab === 'Visión general' && (
          <div className="space-y-5">
            <div>
              <h2 className="mb-2 text-sm font-extrabold text-slate-900">
                Descripción del curso
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {course.description} A lo largo del programa desarrollarás
                competencias prácticas mediante ejercicios aplicados y casos
                reales del sector.
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-sm font-extrabold text-slate-900">
                Objetivos
              </h2>
              <ul className="space-y-2">
                {[
                  'Comprender los fundamentos teóricos clave.',
                  'Aplicar buenas prácticas en escenarios reales.',
                  'Obtener una certificación reconocida.',
                ].map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {goal}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-2 text-sm font-extrabold text-slate-900">
                Este curso incluye
              </h2>
              <div className="space-y-2">
                {highlights.map((h) => {
                  const Icon = h.icon
                  return (
                    <div
                      key={h.label}
                      className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {h.label}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'Temario' && (
          <div className="space-y-3">
            {curriculum.map((mod, i) => {
              const isOpen = openModule === i
              return (
                <div
                  key={mod.title}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                    aria-expanded={isOpen}
                  >
                    <span>
                      <span className="block text-sm font-bold text-slate-900">
                        {mod.title}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {mod.lessons.length} lecciones · {mod.duration}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <ul className="border-t border-slate-100">
                        {mod.lessons.map((lesson) => (
                          <li
                            key={lesson.title}
                            className="flex items-center gap-3 px-4 py-3 text-sm"
                          >
                            {lesson.locked ? (
                              <Lock className="h-4 w-4 shrink-0 text-slate-300" />
                            ) : (
                              <PlayCircle className="h-4 w-4 shrink-0 text-primary" />
                            )}
                            <span
                              className={`flex-1 ${
                                lesson.locked
                                  ? 'text-slate-400'
                                  : 'font-medium text-slate-700'
                              }`}
                            >
                              {lesson.title}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {lesson.duration}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {tab === 'Instructor' && (
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={course.instructorAvatar}
                alt={course.instructor}
                width={72}
                height={72}
                className="h-18 w-18 h-[72px] w-[72px] rounded-2xl object-cover"
              />
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {course.instructor}
                </h2>
                <p className="text-xs font-medium text-primary">
                  MW Consultores de México
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {course.rating} · {course.students.toLocaleString('es-MX')}{' '}
                  alumnos
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Especialista con más de 15 años de experiencia en consultoría
              corporativa. Ha capacitado a miles de profesionales en empresas
              líderes del sector, combinando teoría rigurosa con aplicación
              práctica.
            </p>
            <button className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-700 active:bg-slate-50">
              Ver otros cursos del instructor
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Floating buy bar */}
      <div className="sticky bottom-0 z-10 flex items-center gap-3 border-t border-slate-200 bg-white px-5 py-3 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <div className="shrink-0">
          <p className="text-[10px] text-slate-400">Precio</p>
          <p className="text-lg font-extrabold text-slate-900">
            ${course.price.toLocaleString('es-MX')}
            <span className="ml-1 text-[10px] font-medium text-slate-400">
              MXN
            </span>
          </p>
        </div>
        <button className="flex-1 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 active:scale-[0.98]">
          Comprar ahora
        </button>
      </div>
    </div>
  )
}

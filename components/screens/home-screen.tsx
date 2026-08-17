'use client'

import Image from 'next/image'
import {
  ChevronRight,
  BookOpen,
  GraduationCap,
  Mail,
  PlayCircle,
  UserPlus,
  Globe,
  Send,
  MessageCircle,
} from 'lucide-react'
import { categories, courses } from '@/lib/data'
import { CourseCard } from '@/components/course-card'
import type { Course } from '@/lib/data'

const steps = [
  {
    icon: UserPlus,
    title: 'Regístrate',
    desc: 'Crea tu cuenta gratis en menos de un minuto.',
  },
  {
    icon: BookOpen,
    title: 'Inscríbete a un curso',
    desc: 'Explora el catálogo y elige tu especialidad.',
  },
  {
    icon: PlayCircle,
    title: 'Comienza a aprender',
    desc: 'Estudia a tu ritmo desde cualquier dispositivo.',
  },
]

export function HomeScreen({
  onOpenCourse,
}: {
  onOpenCourse: (course: Course) => void
}) {
  return (
    <div className="pb-6">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 px-5 pb-6 pt-5 text-white">
        <div className="relative z-10 max-w-[62%]">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            MasterAcademy
          </p>
          <h1 className="mt-1 text-2xl font-extrabold leading-tight text-balance">
            Estudia a tu ritmo
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Cursos certificados para impulsar tu carrera profesional.
          </p>
          <button
            type="button"
            className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 active:scale-95"
          >
            Explorar cursos
          </button>
        </div>
        <div className="pointer-events-none absolute -bottom-2 -right-6 h-40 w-40 opacity-90">
          <Image
            src="/hero-learning.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </section>

      {/* Featured carousel */}
      <section className="pt-5">
        <div className="mb-3 flex items-center justify-between px-5">
          <h2 className="text-base font-extrabold text-slate-900">
            Cursos destacados
          </h2>
          <button className="flex items-center text-xs font-semibold text-primary">
            Ver todos <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onClick={() => onOpenCourse(course)}
            />
          ))}
        </div>
      </section>

      {/* Category grid */}
      <section className="px-5 pt-6">
        <h2 className="mb-3 text-base font-extrabold text-slate-900">
          Categorías
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.slice(0, 6).map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                type="button"
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm active:scale-[0.98]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-xs font-bold leading-tight text-slate-900">
                    {cat.name}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {cat.count} cursos
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
              </button>
            )
          })}
        </div>
      </section>

      {/* Onboarding steps */}
      <section className="px-5 pt-6">
        <h2 className="mb-1 text-base font-extrabold text-slate-900">
          Conozca la plataforma
        </h2>
        <p className="mb-4 text-xs text-slate-500">
          Empieza en tres sencillos pasos.
        </p>
        <ol className="relative space-y-4 pl-2">
          <span className="absolute bottom-4 left-[1.4rem] top-4 w-px bg-slate-200" />
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative flex items-start gap-3">
                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow">
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                </span>
                <div className="pt-0.5">
                  <p className="text-sm font-bold text-slate-900">
                    {i + 1}. {step.title}
                  </p>
                  <p className="text-xs text-slate-500">{step.desc}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {/* Recent courses (list) */}
      <section className="px-5 pt-6">
        <h2 className="mb-3 text-base font-extrabold text-slate-900">
          Agregados recientemente
        </h2>
        <div className="space-y-3">
          {courses.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              variant="list"
              onClick={() => onOpenCourse(course)}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-8 bg-slate-900 px-5 py-6 text-slate-300">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="text-sm font-extrabold text-white">
            MasterAcademy
          </span>
        </div>
        <a
          href="mailto:soporte@masteracademy.mx"
          className="mt-3 flex items-center gap-2 text-xs text-slate-300"
        >
          <Mail className="h-4 w-4" /> soporte@masteracademy.mx
        </a>
        <div className="mt-3 flex gap-2">
          {[Globe, Send, MessageCircle].map((Icon, i) => (
            <span
              key={i}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
        </div>
        <p className="mt-4 text-[10px] text-slate-500">
          © 2024 MasterAcademy. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  )
}

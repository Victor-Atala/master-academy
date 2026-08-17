'use client'

import Image from 'next/image'
import { Clock, Eye, Layers, Star } from 'lucide-react'
import type { Course } from '@/lib/data'

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
      <span className="text-xs font-bold text-slate-700">{rating.toFixed(1)}</span>
    </span>
  )
}

function Price({ price, original }: { price: number; original?: number }) {
  return (
    <div className="flex items-baseline gap-1.5">
      {original && (
        <span className="text-xs text-slate-400 line-through">${original}</span>
      )}
      <span className="text-base font-extrabold text-primary">${price}</span>
      <span className="text-[10px] font-medium text-slate-400">MXN</span>
    </div>
  )
}

export function CourseCard({
  course,
  onClick,
  variant = 'carousel',
}: {
  course: Course
  onClick?: () => void
  variant?: 'carousel' | 'list'
}) {
  if (variant === 'list') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex w-full gap-3 rounded-2xl border border-slate-100 bg-white p-3 text-left shadow-sm active:scale-[0.99]"
      >
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
          <Image src={course.thumbnail} alt="" fill className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <Stars rating={course.rating} />
            <span className="text-[10px] text-slate-400">({course.reviews})</span>
          </div>
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-slate-900">
            {course.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-slate-500">
            {course.description}
          </p>
          <div className="mt-1.5">
            <Price price={course.price} original={course.originalPrice} />
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-sm active:scale-[0.99]"
    >
      <div className="relative h-32 w-full bg-slate-100">
        <Image src={course.thumbnail} alt="" fill className="object-cover" />
        <span className="absolute left-2 top-2 rounded-full bg-slate-900/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
          {course.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug text-slate-900">
          {course.title}
        </h3>
        <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {(course.views / 1000).toFixed(1)}k
          </span>
          <span className="flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" /> {course.modules}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {course.hours}h
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
          <Image
            src={course.instructorAvatar}
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="flex-1 truncate text-xs font-medium text-slate-600">
            {course.instructor}
          </span>
        </div>
        <div className="mt-2">
          <Price price={course.price} original={course.originalPrice} />
        </div>
      </div>
    </button>
  )
}

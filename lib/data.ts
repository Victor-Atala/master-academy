import type { LucideIcon } from 'lucide-react'
import {
  Cpu,
  HardHat,
  Briefcase,
  HeartPulse,
  Scale,
  Leaf,
  Calculator,
  Languages,
} from 'lucide-react'

export type Course = {
  id: string
  title: string
  category: string
  thumbnail: string
  views: number
  modules: number
  hours: number
  instructor: string
  instructorAvatar: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  students: number
  description: string
}

export const courses: Course[] = [
  {
    id: 'ciberseguridad',
    title: 'Fundamentos de Ciberseguridad Empresarial',
    category: 'Tecnologías e información',
    thumbnail: '/course-tech.png',
    views: 12480,
    modules: 8,
    hours: 24,
    instructor: 'Ing. Marco Torres',
    instructorAvatar: '/instructor-1.png',
    price: 500,
    originalPrice: 750,
    rating: 4.8,
    reviews: 214,
    students: 1820,
    description:
      'Aprende a proteger la infraestructura digital de tu organización con las mejores prácticas de seguridad, gestión de riesgos y protocolos de respuesta a incidentes.',
  },
  {
    id: 'seguridad-industrial',
    title: 'Seguridad Industrial y Prevención de Riesgos',
    category: 'Seguridad Industrial',
    thumbnail: '/course-safety.png',
    views: 9310,
    modules: 6,
    hours: 18,
    instructor: 'Lic. Ana Beltrán',
    instructorAvatar: '/instructor-2.png',
    price: 2500,
    rating: 4.9,
    reviews: 342,
    students: 2450,
    description:
      'Domina las normas oficiales de seguridad e higiene en el trabajo, identificación de peligros y planes de contingencia para entornos industriales.',
  },
  {
    id: 'finanzas',
    title: 'Administración Financiera para PYMES',
    category: 'Negocios y Finanzas',
    thumbnail: '/course-business.png',
    views: 7640,
    modules: 10,
    hours: 30,
    instructor: 'Ing. Marco Torres',
    instructorAvatar: '/instructor-1.png',
    price: 650,
    originalPrice: 900,
    rating: 4.7,
    reviews: 158,
    students: 1120,
    description:
      'Gestiona el flujo de efectivo, presupuestos y estrategias de crecimiento financiero para pequeñas y medianas empresas.',
  },
  {
    id: 'primeros-auxilios',
    title: 'Primeros Auxilios en el Trabajo',
    category: 'Salud y Bienestar',
    thumbnail: '/course-safety.png',
    views: 5210,
    modules: 5,
    hours: 12,
    instructor: 'Lic. Ana Beltrán',
    instructorAvatar: '/instructor-2.png',
    price: 400,
    rating: 4.6,
    reviews: 98,
    students: 860,
    description:
      'Responde con seguridad ante emergencias médicas comunes en el entorno laboral con técnicas certificadas de primeros auxilios.',
  },
]

export type Category = {
  id: string
  name: string
  count: number
  icon: LucideIcon
}

export const categories: Category[] = [
  { id: 'tech', name: 'Tecnologías e información', count: 42, icon: Cpu },
  { id: 'safety', name: 'Seguridad Industrial', count: 28, icon: HardHat },
  { id: 'business', name: 'Negocios y Finanzas', count: 35, icon: Briefcase },
  { id: 'health', name: 'Salud y Bienestar', count: 19, icon: HeartPulse },
  { id: 'legal', name: 'Legal y Normativo', count: 14, icon: Scale },
  { id: 'environment', name: 'Medio Ambiente', count: 11, icon: Leaf },
  { id: 'accounting', name: 'Contabilidad', count: 22, icon: Calculator },
  { id: 'languages', name: 'Idiomas', count: 17, icon: Languages },
]

export type CurriculumModule = {
  title: string
  duration: string
  lessons: { title: string; locked: boolean; duration: string }[]
}

export const curriculum: CurriculumModule[] = [
  {
    title: 'Módulo 1 · Introducción a la Seguridad',
    duration: '2h 30m',
    lessons: [
      { title: 'Bienvenida al curso', locked: false, duration: '05:20' },
      { title: 'Marco normativo (NOM-STPS)', locked: false, duration: '18:40' },
      { title: 'Identificación de riesgos', locked: true, duration: '22:10' },
    ],
  },
  {
    title: 'Módulo 2 · Equipo de Protección Personal',
    duration: '3h 10m',
    lessons: [
      { title: 'Tipos de EPP', locked: true, duration: '15:30' },
      { title: 'Selección y mantenimiento', locked: true, duration: '20:00' },
      { title: 'Casos prácticos', locked: true, duration: '28:45' },
    ],
  },
  {
    title: 'Módulo 3 · Planes de Emergencia',
    duration: '4h 00m',
    lessons: [
      { title: 'Rutas de evacuación', locked: true, duration: '19:15' },
      { title: 'Simulacros', locked: true, duration: '25:00' },
      { title: 'Evaluación final', locked: true, duration: '30:00' },
    ],
  },
]

export type RegistryRecord = {
  name: string
  folio: string
  courses: { title: string; date: string }[]
}

export const registryRecords: Record<string, RegistryRecord> = {
  'MA-2024-8891': {
    name: 'Juan Carlos Ramírez López',
    folio: 'MA-2024-8891',
    courses: [
      { title: 'Seguridad Industrial y Prevención de Riesgos', date: '14 mar 2024' },
      { title: 'Primeros Auxilios en el Trabajo', date: '02 feb 2024' },
    ],
  },
}

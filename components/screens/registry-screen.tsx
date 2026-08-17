'use client'

import { useState } from 'react'
import {
  BadgeCheck,
  Download,
  FileSearch,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { registryRecords } from '@/lib/data'
import type { RegistryRecord } from '@/lib/data'

export function RegistryScreen() {
  const [folio, setFolio] = useState('')
  const [result, setResult] = useState<RegistryRecord | null>(null)
  const [searched, setSearched] = useState(false)

  function handleSearch() {
    const key = folio.trim().toUpperCase()
    setResult(registryRecords[key] ?? null)
    setSearched(true)
  }

  return (
    <div className="pb-6">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-primary/70 px-5 pb-6 pt-6 text-white">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <h1 className="mt-3 text-xl font-extrabold leading-tight text-balance">
          Padrón de personas capacitadas
        </h1>
        <p className="mt-1.5 text-sm text-slate-200">
          Verifica públicamente la autenticidad de un certificado emitido por
          MasterAcademy usando el número de folio.
        </p>
      </section>

      {/* Search form */}
      <section className="px-5 pt-5">
        <label
          htmlFor="folio"
          className="mb-2 block text-xs font-bold text-slate-700"
        >
          Número de folio
        </label>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
          <FileSearch className="h-4 w-4 text-slate-400" />
          <input
            id="folio"
            value={folio}
            onChange={(e) => setFolio(e.target.value)}
            placeholder="Ej. MA-2024-8891"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>
        <button
          type="button"
          onClick={handleSearch}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 active:scale-[0.98]"
        >
          <Search className="h-4 w-4" />
          Buscar
        </button>
        <p className="mt-2 text-center text-[11px] text-slate-400">
          Prueba con el folio de ejemplo: MA-2024-8891
        </p>
      </section>

      {/* Result */}
      {searched && (
        <section className="px-5 pt-5">
          {result ? (
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
                <div>
                  <p className="text-[11px] font-medium text-slate-400">
                    Folio {result.folio}
                  </p>
                  <p className="text-base font-extrabold text-slate-900">
                    {result.name}
                  </p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Certificado
                </span>
              </div>
              <div className="px-4 py-2">
                <p className="py-2 text-xs font-bold text-slate-700">
                  Cursos completados
                </p>
                <ul className="divide-y divide-slate-100">
                  {result.courses.map((c) => (
                    <li
                      key={c.title}
                      className="flex items-center gap-3 py-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {c.title}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Finalizado el {c.date}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="flex shrink-0 items-center gap-1 rounded-lg border border-primary/30 px-2.5 py-2 text-[11px] font-bold text-primary active:bg-primary/5"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Certificado
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center">
              <FileSearch className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">
                Sin resultados
              </p>
              <p className="text-xs text-slate-400">
                No encontramos un registro con ese folio. Verifica e intenta de
                nuevo.
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

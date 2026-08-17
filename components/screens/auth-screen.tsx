'use client'

import { useState } from 'react'
import { Eye, EyeOff, GraduationCap, Lock, Mail, User } from 'lucide-react'

function Field({
  id,
  label,
  type = 'text',
  placeholder,
  icon: Icon,
}: {
  id: string
  label: string
  type?: string
  placeholder: string
  icon: typeof Mail
}) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3">
        <Icon className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          id={id}
          type={isPassword ? (show ? 'text' : 'password') : type}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="text-slate-400"
            aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    </div>
  )
}

export function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login')

  return (
    <div className="flex min-h-full flex-col bg-slate-50 px-5 pb-8 pt-8">
      {/* Brand */}
      <div className="mb-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
          <GraduationCap className="h-7 w-7" />
        </span>
        <h1 className="mt-3 text-xl font-extrabold text-slate-900">
          Master<span className="text-primary">Academy</span>
        </h1>
        <p className="text-sm text-slate-500">
          {mode === 'login'
            ? 'Bienvenido de vuelta'
            : 'Crea tu cuenta gratuita'}
        </p>
      </div>

      {/* Segmented toggle */}
      <div className="mb-5 flex rounded-xl bg-slate-200/70 p-1">
        {(['login', 'register'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-colors ${
              mode === m
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        ))}
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        {mode === 'login' ? (
          <div className="space-y-4">
            <Field
              id="email"
              label="Correo electrónico"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              icon={Mail}
            />
            <Field
              id="password"
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              icon={Lock}
            />
            <div className="text-right">
              <button className="text-xs font-semibold text-primary">
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <button className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 active:scale-[0.98]">
              Ingresar
            </button>
            <p className="text-center text-xs text-slate-500">
              ¿No tienes cuenta?{' '}
              <button
                onClick={() => setMode('register')}
                className="font-bold text-emerald-600"
              >
                Regístrate gratis
              </button>
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <Field
              id="name"
              label="Nombre(s)"
              placeholder="Juan Carlos"
              icon={User}
            />
            <div className="grid grid-cols-2 gap-3">
              <Field
                id="paternal"
                label="Apellido paterno"
                placeholder="Ramírez"
                icon={User}
              />
              <Field
                id="maternal"
                label="Apellido materno"
                placeholder="López"
                icon={User}
              />
            </div>
            <Field
              id="reg-email"
              label="Correo electrónico"
              type="email"
              placeholder="tucorreo@ejemplo.com"
              icon={Mail}
            />
            <Field
              id="reg-password"
              label="Contraseña"
              type="password"
              placeholder="Mínimo 8 caracteres"
              icon={Lock}
            />
            <button className="w-full rounded-xl bg-emerald-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 active:scale-[0.98]">
              Crear cuenta gratis
            </button>
            <p className="text-center text-xs text-slate-500">
              ¿Ya tienes cuenta?{' '}
              <button
                onClick={() => setMode('login')}
                className="font-bold text-primary"
              >
                Inicia sesión
              </button>
            </p>
          </div>
        )}
      </div>

      <p className="mt-5 text-center text-[10px] leading-relaxed text-slate-400">
        Al continuar aceptas los Términos y Condiciones y el Aviso de
        Privacidad de MasterAcademy.
      </p>
    </div>
  )
}

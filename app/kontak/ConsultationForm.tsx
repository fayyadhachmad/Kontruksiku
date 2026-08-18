'use client'

import { useState, useCallback } from 'react'
import { ChevronDown } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  name: string
  email: string
  phone: string
  projectType: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  projectType?: string
  message?: string
}

// ─── Constants ────────────────────────────────────────────────────────────────

const WA_NUMBER = '6285695570167'

const PROJECT_TYPE_LABELS: Record<string, string> = {
  komersial: 'Komersial',
  residensial: 'Residensial',
  infrastruktur: 'Infrastruktur',
  renovasi: 'Renovasi',
  lainnya: 'Lainnya',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

function buildWhatsAppMessage(data: FormData): string {
  const projectLabel = PROJECT_TYPE_LABELS[data.projectType] ?? data.projectType

  const lines = [
    'Halo KONTRUKSIKU, saya ingin melakukan konsultasi proyek.',
    '',
    '*Data Konsultasi*',
    `Nama: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Nomor Telepon: ${data.phone.trim()}`,
    `Tipe Proyek: ${projectLabel}`,
    '',
    '*Detail Proyek / Pesan:*',
    data.message.trim(),
    '',
    'Terima kasih.',
  ]

  return lines.join('\n')
}

function buildWhatsAppUrl(data: FormData): string {
  const message = buildWhatsAppMessage(data)
  // encodeURIComponent handles spaces, newlines, special chars correctly
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ConsultationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // ── Input handlers ──────────────────────────────────────────────────────────

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { id, value } = e.target
      setFormData((prev) => ({ ...prev, [id]: value }))
      // Clear error on change
      setErrors((prev) => ({ ...prev, [id]: undefined }))
    },
    []
  )

  // ── Validation ──────────────────────────────────────────────────────────────

  function validate(data: FormData): FormErrors {
    const errs: FormErrors = {}

    if (!data.name.trim()) {
      errs.name = 'Nama lengkap wajib diisi.'
    }

    if (!data.email.trim()) {
      errs.email = 'Alamat email wajib diisi.'
    } else if (!validateEmail(data.email)) {
      errs.email = 'Format email tidak valid.'
    }

    if (!data.phone.trim()) {
      errs.phone = 'Nomor telepon wajib diisi.'
    }

    if (!data.projectType) {
      errs.projectType = 'Tipe proyek wajib dipilih.'
    }

    if (!data.message.trim()) {
      errs.message = 'Detail proyek / pesan wajib diisi.'
    }

    return errs
  }

  // ── Submit ──────────────────────────────────────────────────────────────────

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      // Prevent multiple submissions
      if (isSubmitting) return

      const errs = validate(formData)
      if (Object.keys(errs).length > 0) {
        setErrors(errs)
        // Scroll to first error field
        const firstErrorId = Object.keys(errs)[0]
        document.getElementById(firstErrorId)?.focus()
        return
      }

      setIsSubmitting(true)

      // Small delay so the loading state is visible before navigation
      await new Promise((resolve) => setTimeout(resolve, 300))

      const url = buildWhatsAppUrl(formData)

      // Open WA — works on both mobile (app) and desktop (web.whatsapp.com)
      window.open(url, '_blank', 'noopener,noreferrer')

      setIsSubmitting(false)
    },
    [formData, isSubmitting]
  )

  // ── Field helpers ───────────────────────────────────────────────────────────

  const fieldClass = (hasError: boolean) =>
    `peer w-full h-14 bg-surface px-4 border rounded-xl focus:ring-1 outline-none transition-all pt-4 pb-1 text-sm ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
        : 'border-outline-variant/50 focus:border-primary focus:ring-primary'
    }`

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>

      {/* Row 1: Nama + Email */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Nama Lengkap */}
        <div className="relative">
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            className={fieldClass(!!errors.name)}
            placeholder=" "
            autoComplete="name"
            disabled={isSubmitting}
          />
          <label
            htmlFor="name"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-3 peer-[&:not(:placeholder-shown)]:text-xs pointer-events-none"
          >
            Nama Lengkap
          </label>
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.name}
            </p>
          )}
        </div>

        {/* Alamat Email */}
        <div className="relative">
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            className={fieldClass(!!errors.email)}
            placeholder=" "
            autoComplete="email"
            disabled={isSubmitting}
          />
          <label
            htmlFor="email"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-3 peer-[&:not(:placeholder-shown)]:text-xs pointer-events-none"
          >
            Alamat Email
          </label>
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Telepon + Tipe Proyek */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Nomor Telepon */}
        <div className="relative">
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={handleChange}
            className={fieldClass(!!errors.phone)}
            placeholder=" "
            autoComplete="tel"
            disabled={isSubmitting}
          />
          <label
            htmlFor="phone"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm transition-all peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-3 peer-[&:not(:placeholder-shown)]:text-xs pointer-events-none"
          >
            Nomor Telepon
          </label>
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.phone}
            </p>
          )}
        </div>

        {/* Tipe Proyek */}
        <div className="flex flex-col justify-center">
          <div className="relative">
            <select
              id="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className={`w-full h-14 bg-surface px-4 border rounded-xl focus:ring-1 outline-none text-sm appearance-none transition-all ${
                !formData.projectType ? 'text-on-surface-variant' : 'text-on-surface'
              } ${
                errors.projectType
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
                  : 'border-outline-variant/50 focus:border-primary focus:ring-primary'
              }`}
              disabled={isSubmitting}
            >
              <option value="" disabled>Pilih Tipe Proyek</option>
              <option value="komersial">Komersial</option>
              <option value="residensial">Residensial</option>
              <option value="infrastruktur">Infrastruktur</option>
              <option value="renovasi">Renovasi</option>
              <option value="lainnya">Lainnya</option>
            </select>
            <ChevronDown size={24} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline" />
          </div>
          {errors.projectType && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.projectType}
            </p>
          )}
        </div>
      </div>

      {/* Detail Proyek / Pesan */}
      <div className="relative">
        <textarea
          id="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`peer w-full bg-surface px-4 py-4 border rounded-xl focus:ring-1 outline-none transition-all pt-6 text-sm resize-none ${
            errors.message
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
              : 'border-outline-variant/50 focus:border-primary focus:ring-primary'
          }`}
          placeholder=" "
          disabled={isSubmitting}
        />
        <label
          htmlFor="message"
          className="absolute left-4 top-4 text-on-surface-variant text-sm transition-all peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-xs pointer-events-none"
        >
          Detail Proyek / Pesan
        </label>
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
            <span>⚠</span> {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 bg-primary text-white font-bold tracking-wide rounded-xl hover:bg-inverse-surface transition-colors mt-4 flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            {/* Spinner */}
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            MEMPROSES...
          </>
        ) : (
          'KIRIM PESAN'
        )}
      </button>
    </form>
  )
}

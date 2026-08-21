"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { X, MessageCircle } from "lucide-react"

// Numero de WhatsApp del agente en Cuba (solo digitos, con codigo de pais).
const WHATSAPP_NUMBER = "19453912178"

const CUBA_PROVINCES = [
  "Pinar del Río",
  "Artemisa",
  "La Habana",
  "Mayabeque",
  "Matanzas",
  "Cienfuegos",
  "Villa Clara",
  "Sancti Spíritus",
  "Ciego de Ávila",
  "Camagüey",
  "Las Tunas",
  "Holguín",
  "Granma",
  "Santiago de Cuba",
  "Guantánamo",
]

type WhatsAppLeadDialogProps = {
  open: boolean
  planName: string | null
  planPrice?: string
  planPriceNote?: string
  onClose: () => void
}

export function WhatsAppLeadDialog({
  open,
  planName,
  planPrice,
  planPriceNote,
  onClose,
}: WhatsAppLeadDialogProps) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [province, setProvince] = useState("")
  const [installationType, setInstallationType] = useState("")
  const [error, setError] = useState("")
  const isPremiumPlan = planName === "Premium"
  const firstFieldRef = useRef<HTMLInputElement>(null)

  // Reinicia el formulario y enfoca el primer campo al abrir.
  useEffect(() => {
    if (open) {
      setName("")
      setPhone("")
      setAddress("")
      setProvince("")
      setInstallationType("")
      setError("")
      const t = setTimeout(() => firstFieldRef.current?.focus(), 50)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    const invalidSelection = isPremiumPlan
      ? installationType === "Local (sin internet)"
      : installationType === "En la Nube (online 24/7)"

    if (invalidSelection) {
      setInstallationType("")
    }
  }, [installationType, isPremiumPlan])

  // Cierra con la tecla Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !address.trim() || !province || !installationType) {
      setError("Por favor completa todos los campos.")
      return
    }

    const message = [
      "*SOLICITUD DE SERVICIO UPLINK*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "*DATOS DEL CLIENTE*",
      `• Nombre: ${name.trim()}`,
      `• Móvil: ${phone.trim()}`,
      "",
      "*DIRECCIÓN DE INSTALACIÓN*",
      `• Dirección: ${address.trim()}`,
      `• Provincia: ${province}`,
      "",
      "*TIPO DE INSTALACIÓN*",
      `• Modalidad: ${installationType}`,
      "",
      "*PLAN CONTRATADO*",
      `• Modalidad: ${planName}`,
      ...(planPrice ? [`• Precio: ${planPrice}${planPriceNote ? ` ${planPriceNote}` : ""}`] : []),
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "Gracias. Quedo a la espera de la confirmación de un agente.",
    ].join("\n")

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    // Abre WhatsApp en una nueva pestaña (o la actual si estamos dentro de un iframe de preview).
    if (typeof window !== "undefined" && window.self !== window.top) {
      window.open(url, "_blank", "noopener,noreferrer")
    } else {
      window.open(url, "_blank", "noopener,noreferrer")
    }

    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-foreground/50 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-dialog-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Cerrar"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Modalidad seleccionada
        </span>
        <h2
          id="whatsapp-dialog-title"
          className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground"
        >
          {planName}
          {planPrice ? (
            <span className="ml-2 text-lg font-semibold text-muted-foreground">
              {planPrice}
              {planPriceNote ? ` ${planPriceNote}` : ""}
            </span>
          ) : null}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Completa tus datos y uno de nuestros agentes en Cuba se pondrá en contacto
          contigo por WhatsApp.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-name" className="text-sm font-medium text-foreground">
              Nombre completo
            </label>
            <input
              id="lead-name"
              ref={firstFieldRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. María Rodríguez"
              className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-phone" className="text-sm font-medium text-foreground">
              Número de móvil
            </label>
            <input
              id="lead-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ej. +53 5 555 5555"
              className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-address" className="text-sm font-medium text-foreground">
              Dirección
            </label>
            <textarea
              id="lead-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Calle, número y referencias"
              rows={2}
              className="resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-province" className="text-sm font-medium text-foreground">
                Provincia
              </label>
              <select
                id="lead-province"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Selecciona una provincia</option>
                {CUBA_PROVINCES.map((provinceName) => (
                  <option key={provinceName} value={provinceName}>
                    {provinceName}
                  </option>
                ))}
              </select>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-medium text-foreground">Tipo de instalación</legend>
            {!isPremiumPlan ? (
              <p className="text-xs leading-relaxed text-muted-foreground">
                La instalación en la nube está disponible exclusivamente con el plan Premium.
              </p>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { value: "Local (sin internet)", description: "Para trabajar dentro de tu red local." },
                { value: "En la Nube (online 24/7)", description: "Acceso desde cualquier lugar con internet." },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex flex-col gap-1 rounded-xl border p-3 transition-colors ${
                    ((option.value === "En la Nube (online 24/7)" && !isPremiumPlan) ||
                      (option.value === "Local (sin internet)" && isPremiumPlan))
                      ? "cursor-not-allowed border-border bg-muted/40 opacity-60"
                      : installationType === option.value
                        ? "cursor-pointer border-primary bg-primary/5"
                        : "cursor-pointer border-border hover:border-primary/50"
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <input
                      type="radio"
                      name="installation-type"
                      value={option.value}
                      checked={installationType === option.value}
                      onChange={(e) => setInstallationType(e.target.value)}
                      disabled={
                        (option.value === "En la Nube (online 24/7)" && !isPremiumPlan) ||
                        (option.value === "Local (sin internet)" && isPremiumPlan)
                      }
                      className="accent-primary"
                    />
                    {option.value}
                  </span>
                  <span className="pl-6 text-xs leading-relaxed text-muted-foreground">
                    {option.description}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {error ? (
            <p className="text-sm font-medium text-destructive">{error}</p>
          ) : null}

          <Button type="submit" size="lg" className="mt-2 w-full gap-2">
            <MessageCircle className="h-4 w-4" />
            Enviar por WhatsApp
          </Button>
        </form>
      </div>
    </div>
  )
}

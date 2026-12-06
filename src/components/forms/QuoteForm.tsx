"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  buildGmailComposeUrl,
  buildWhatsAppUrl,
  formatQuoteMessage,
} from "@/lib/contact";
import type { AttendanceModality, QuoteFormPayload } from "@/types";

type FormErrors = Partial<Record<keyof QuoteFormPayload, string>>;

const CITY_SUGGESTIONS = [
  ...SITE_CONFIG.coverage.cities,
  "Otra ciudad (Atención remota)",
];

function resolveInitialService(slugParam: string | null): string {
  if (!slugParam) {
    return SERVICES[0]?.title ?? "";
  }
  const matched = SERVICES.find((service) => service.slug === slugParam);
  return matched ? matched.title : SERVICES[0]?.title ?? "";
}

function validateForm(values: QuoteFormPayload): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Ingresa tu nombre o el nombre de tu empresa.";
  }

  const trimmedContact = values.contactValue.trim();
  if (!trimmedContact) {
    errors.contactValue = "Indica un número de WhatsApp o correo para responderte.";
  } else if (
    values.contactMethod === "Correo" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)
  ) {
    errors.contactValue = "Ingresa un correo electrónico válido.";
  } else if (
    values.contactMethod === "WhatsApp" &&
    trimmedContact.replace(/\D/g, "").length < 7
  ) {
    errors.contactValue = "Ingresa un número telefónico válido (mínimo 7 dígitos).";
  }

  if (!values.serviceTitle.trim()) {
    errors.serviceTitle = "Selecciona el servicio de interés.";
  }

  if (values.city.trim().length < 2) {
    errors.city = "Indica la ciudad o municipio.";
  }

  if (values.details.trim().length < 10) {
    errors.details =
      "Describe brevemente lo que necesitas (mínimo 10 caracteres).";
  }

  return errors;
}

/**
 * Formulario interactivo de solicitud de cotización sin base de datos:
 * valida los campos en el cliente y abre directamente WhatsApp o el cliente de
 * correo con el mensaje preparado para que el usuario revise y confirme el envío.
 */
export function QuoteForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("servicio");

  const [values, setValues] = useState<QuoteFormPayload>(() => ({
    name: "",
    contactMethod: "WhatsApp",
    contactValue: "",
    serviceTitle: resolveInitialService(serviceParam),
    modality: "Presencial",
    city: SITE_CONFIG.coverage.cities[0] ?? "Pereira",
    details: "",
  }));

  const [errors, setErrors] = useState<FormErrors>({});

  function updateField<K extends keyof QuoteFormPayload>(
    field: K,
    value: QuoteFormPayload[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const sanitizedPayload: QuoteFormPayload = {
      ...values,
      name: values.name.trim(),
      contactValue: values.contactValue.trim(),
      city: values.city.trim(),
      details: values.details.trim(),
    };

    const formattedMessage = formatQuoteMessage(sanitizedPayload);

    if (sanitizedPayload.contactMethod === "WhatsApp") {
      const whatsappUrl = buildWhatsAppUrl(formattedMessage);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const gmailUrl = buildGmailComposeUrl(
      `Solicitud de cotización - ${sanitizedPayload.serviceTitle}`,
      formattedMessage
    );
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  }

  const isWhatsApp = values.contactMethod === "WhatsApp";

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink transition-colors placeholder:text-slate-400 focus:border-brand-electric focus:outline-2 focus:outline-offset-0 focus:outline-brand-electric/30";

  return (
    <div className="space-y-6">
      <Card variant="accent" className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-name"
                className="block text-sm font-semibold text-brand-navy"
              >
                Nombre completo o empresa *
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Ej. Laura Gómez / Ferretería Central"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "quote-name-error" : undefined}
                className={inputBaseClass}
              />
              {errors.name && (
                <p
                  id="quote-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-service"
                className="block text-sm font-semibold text-brand-navy"
              >
                Servicio de interés *
              </label>
              <select
                id="quote-service"
                name="serviceTitle"
                value={values.serviceTitle}
                onChange={(e) => updateField("serviceTitle", e.target.value)}
                aria-invalid={Boolean(errors.serviceTitle)}
                aria-describedby={
                  errors.serviceTitle ? "quote-service-error" : undefined
                }
                className={inputBaseClass}
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Otro / Orientación tecnológica general">
                  Otro / Orientación tecnológica general
                </option>
              </select>
              {errors.serviceTitle && (
                <p
                  id="quote-service-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.serviceTitle}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className="block text-sm font-semibold text-brand-navy">
                Medio de contacto preferido *
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {(["WhatsApp", "Correo"] as const).map((method) => {
                  const active = values.contactMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => updateField("contactMethod", method)}
                      aria-pressed={active}
                      className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-electric ${
                        active
                          ? "border-brand-electric bg-brand-electric/10 text-brand-navy"
                          : "border-slate-300 bg-white text-ink-muted hover:border-brand-navy/40"
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="quote-contact-value"
                className="block text-sm font-semibold text-brand-navy"
              >
                {values.contactMethod === "Correo"
                  ? "Tu correo electrónico *"
                  : "Tu número de WhatsApp *"}
              </label>
              <input
                id="quote-contact-value"
                name="contactValue"
                type={values.contactMethod === "Correo" ? "email" : "tel"}
                autoComplete={
                  values.contactMethod === "Correo" ? "email" : "tel"
                }
                value={values.contactValue}
                onChange={(e) => updateField("contactValue", e.target.value)}
                placeholder={
                  values.contactMethod === "Correo"
                    ? "nombre@correo.com"
                    : "Ej. 310 000 0000"
                }
                aria-invalid={Boolean(errors.contactValue)}
                aria-describedby={
                  errors.contactValue ? "quote-contact-error" : undefined
                }
                className={inputBaseClass}
              />
              {errors.contactValue && (
                <p
                  id="quote-contact-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.contactValue}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className="block text-sm font-semibold text-brand-navy">
                Modalidad de atención *
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {(["Presencial", "Remoto"] as AttendanceModality[]).map(
                  (modality) => {
                    const active = values.modality === modality;
                    return (
                      <button
                        key={modality}
                        type="button"
                        onClick={() => updateField("modality", modality)}
                        aria-pressed={active}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-electric ${
                          active
                            ? "border-brand-electric bg-brand-electric/10 text-brand-navy"
                            : "border-slate-300 bg-white text-ink-muted hover:border-brand-navy/40"
                        }`}
                      >
                        {modality}
                      </button>
                    );
                  }
                )}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="quote-city"
                className="block text-sm font-semibold text-brand-navy"
              >
                Ciudad o municipio *
              </label>
              <select
                id="quote-city"
                name="city"
                value={values.city}
                onChange={(e) => updateField("city", e.target.value)}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? "quote-city-error" : undefined}
                className={inputBaseClass}
              >
                {CITY_SUGGESTIONS.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              {errors.city && (
                <p
                  id="quote-city-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.city}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-details"
              className="block text-sm font-semibold text-brand-navy"
            >
              Cuéntanos qué necesitas resolver *
            </label>
            <textarea
              id="quote-details"
              name="details"
              rows={4}
              value={values.details}
              onChange={(e) => updateField("details", e.target.value)}
              placeholder="Ej. Necesitamos organizar la red Wi-Fi de una oficina de 6 equipos en Dosquebradas y configurar copias de respaldo automáticas."
              aria-invalid={Boolean(errors.details)}
              aria-describedby={
                errors.details ? "quote-details-error" : undefined
              }
              className={inputBaseClass}
            />
            {errors.details && (
              <p
                id="quote-details-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.details}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink-muted">
              {isWhatsApp
                ? "Se abrirá el enlace universal de WhatsApp (app o WhatsApp Web) con tu solicitud precargada para que revises y confirmes el envío."
                : "Se abrirá Gmail en tu navegador con el destinatario, asunto y mensaje preparados para que revises y confirmes el envío."}
            </p>
            <Button type="submit" variant="primary" size="lg" className="group shrink-0">
              {isWhatsApp ? (
                <MessageCircle
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              ) : (
                <Mail
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              )}
              <span>
                {isWhatsApp
                  ? "Enviar solicitud por WhatsApp"
                  : "Enviar solicitud por correo"}
              </span>
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

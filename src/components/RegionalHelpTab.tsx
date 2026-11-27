import React from 'react';
import { Building2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { NATIONAL_HELPLINES, REGIONAL_CENTERS } from '../data/regionalHelpData';

export const RegionalHelpTab: React.FC = () => {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-[15px] font-semibold text-[#2563EB]">
          Yaracuy · Lara · Cobertura Nacional Venezuela
        </p>
        <h1 className="text-[26px] font-bold leading-tight text-[#1B365D] sm:text-[32px]">
          Red Regional de Ayuda Emocional
        </h1>
        <p className="max-w-3xl text-[17px] leading-[1.7] text-[#1B365D]/85 sm:text-[18px]">
          No tienes que atravesar los días difíciles en silencio. Aquí tienes los centros de atención presencial en la
          región centro-occidental y los botones directos para llamar o escribir por WhatsApp a servicios psicológicos
          gratuitos y solidarios en Venezuela.
        </p>
      </header>

      {/* Líneas Gratuitas y Telepsicología Nacional (Acceso más inmediato en móvil) */}
      <section aria-labelledby="national-lines-heading" className="space-y-5">
        <div>
          <h2 id="national-lines-heading" className="text-[23px] font-bold text-[#1B365D] sm:text-[26px]">
            Líneas Gratuitas y Telepsicología Nacional (Venezuela)
          </h2>
          <p className="mt-1.5 text-[17px] text-[#1B365D]/80">
            Pulsa el botón azul para llamar directamente o el botón verde para abrir una conversación en WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {NATIONAL_HELPLINES.map((line) => (
            <article
              key={line.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-[15px] font-semibold text-[#2563EB]">
                  {line.organization} · {line.costLabel}
                </p>
                <h3 className="mt-1.5 text-[22px] font-bold leading-snug text-[#1B365D]">
                  {line.name}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-[#1B365D]/88">
                  {line.description}
                </p>
                <p className="mt-3 flex items-center gap-2 text-[16px] font-medium text-[#1B365D]/75">
                  <Clock className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{line.schedule}</span>
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {line.phones.map((phone) => (
                  <div key={phone.display} className="space-y-2.5">
                    <p className="text-[18px] font-bold text-[#1B365D] tabular-nums">
                      Teléfono: {phone.display}
                    </p>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <a
                        href={phone.telHref}
                        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.98]"
                      >
                        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>Llamar ahora</span>
                      </a>
                      <a
                        href={phone.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#166534] active:scale-[0.98]"
                      >
                        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>Escribir WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Atención Presencial Regional (Centro-Occidente) */}
      <section aria-labelledby="regional-centers-heading" className="space-y-5">
        <div>
          <h2 id="regional-centers-heading" className="text-[23px] font-bold text-[#1B365D] sm:text-[26px]">
            Atención Presencial Regional (Centro-Occidente)
          </h2>
          <p className="mt-1.5 text-[17px] text-[#1B365D]/80">
            Centros públicos y universitarios de referencia en los estados Yaracuy y Lara.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {REGIONAL_CENTERS.map((center) => (
            <article
              key={center.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-[15px] font-semibold text-[#2563EB]">
                  {center.city} · {center.state}
                </p>
                <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-[#1B365D]">
                  {center.name}
                </h3>
                <p className="mt-3 flex items-start gap-2 text-[17px] font-semibold leading-snug text-[#1B365D]">
                  <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{center.services}</span>
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-[#1B365D]/85">
                  {center.guidance}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.mapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#1B365D]/20 bg-[#F8FAFC] px-4 py-2.5 text-[17px] font-semibold text-[#1B365D] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                >
                  <MapPin className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>Ver ubicación en mapa</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Recordatorio ante emergencias */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
        <h2 className="text-[22px] font-bold text-[#1B365D]">
          ¿Qué hacer ante una emergencia médica o crisis emocional aguda?
        </h2>
        <p className="mt-2.5 text-[17px] leading-[1.7] text-[#1B365D]/88">
          Si sientes un mareo intenso, subida fuerte de tensión, dolor en el pecho o una angustia que sientes que no
          puedes controlar sola, llama de inmediato a un vecino o familiar cercano desde tu pestaña{' '}
          <strong>Mi Espacio</strong>, comunícate con emergencias nacionales (<strong>911</strong>) o acude al
          servicio de emergencias del Hospital Dr. Rafael Rangel o el ambulatorio más cercano.
        </p>
        <div className="mt-4">
          <a
            href="tel:911"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1B365D] px-6 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#142947]"
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Llamar a Emergencias (911)</span>
          </a>
        </div>
      </section>
    </div>
  );
};

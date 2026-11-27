import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Heart, Mail, ShieldAlert, Sun } from 'lucide-react';
import { HEART_CHECK_OPTIONS } from '../data/compassData';
import type { HeartOptionId, TabId } from '../types';

interface HomeTabProps {
  onNavigate: (tab: TabId, faqId?: number) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({ onNavigate }) => {
  const [selectedHeartId, setSelectedHeartId] = useState<HeartOptionId | null>(null);
  const [authorImgError, setAuthorImgError] = useState(false);

  const selectedOption = HEART_CHECK_OPTIONS.find((opt) => opt.id === selectedHeartId) ?? null;

  const getOptionIcon = (id: HeartOptionId, isSelected: boolean) => {
    const colorClass = isSelected ? 'text-white' : 'text-[#2563EB]';
    if (id === 'tristeza') return <Heart className={`h-6 w-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
    if (id === 'salud') return <ShieldAlert className={`h-6 w-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
    return <Sun className={`h-6 w-6 shrink-0 ${colorClass}`} aria-hidden="true" />;
  };

  return (
    <div className="space-y-10">
      {/* Bienvenida */}
      <section aria-labelledby="welcome-heading" className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9">
        <h1
          id="welcome-heading"
          className="text-[26px] font-bold leading-tight text-[#1B365D] sm:text-[34px]"
        >
          Bienvenida a Sentido y Raíces
        </h1>
        <div className="mt-4 max-w-3xl space-y-4 text-[17px] leading-[1.7] text-[#1B365D]/90 sm:text-[18px]">
          <p>
            Esta guía psicoeducativa nace de escuchar con respeto y cercanía las vivencias reales de madres y abuelas
            en <strong>Yaritagua (Municipio Peña, estado Yaracuy)</strong>, en el marco de una investigación
            universitaria sobre el sentido de vida ante la migración familiar.
          </p>
          <p>
            Sus testimonios demuestran que, aun frente a la tristeza de la distancia y la casa en silencio, la vejez es
            un espacio vivo de <strong>reencuentro personal, dignidad y resiliencia</strong>. Aquí encontrarás palabras
            claras, acompañamiento práctico y líneas gratuitas de ayuda siempre a tu alcance.
          </p>
        </div>
      </section>

      {/* Autoevaluación rápida: ¿Cómo está tu corazón hoy? */}
      <section aria-labelledby="compass-heading" className="space-y-5">
        <div>
          <h2 id="compass-heading" className="text-[24px] font-bold leading-snug text-[#1B365D] sm:text-[28px]">
            ¿Cómo está tu corazón hoy?
          </h2>
          <p className="mt-2 text-[17px] leading-relaxed text-[#1B365D]/80">
            Pulsa la frase que mejor describa cómo te sientes en este momento para recibir una reflexión y tres pasos
            sencillos para tu día.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3" role="radiogroup" aria-label="Autoevaluación emocional">
          {HEART_CHECK_OPTIONS.map((option) => {
            const isSelected = selectedHeartId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedHeartId(option.id)}
                className={`flex min-h-[84px] w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-150 active:scale-[0.99] ${
                  isSelected
                    ? 'border-[#1B365D] bg-[#1B365D] text-white shadow-md'
                    : 'border-slate-200 bg-white text-[#1B365D] hover:border-[#2563EB] hover:bg-[#F8FAFC]'
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    isSelected ? 'bg-[#2563EB]' : 'bg-[#EFF6FF]'
                  }`}
                >
                  {getOptionIcon(option.id, isSelected)}
                </div>
                <span className="text-[17px] font-semibold leading-snug sm:text-[18px]">{option.prompt}</span>
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <article
            aria-live="polite"
            className="rounded-3xl border border-[#2563EB]/30 bg-white p-6 sm:p-8"
          >
            <p className="text-[15px] font-semibold text-[#2563EB]">{selectedOption.franklValue}</p>
            <h3 className="mt-2 text-[23px] font-bold leading-snug text-[#1B365D] sm:text-[26px]">
              {selectedOption.heading}
            </h3>

            <div className="mt-4 space-y-4 text-[17px] leading-[1.7] text-[#1B365D]/90 sm:text-[18px]">
              {selectedOption.reflectionParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-6 rounded-2xl bg-[#F8FAFC] p-5 text-[17px] italic leading-relaxed text-[#1B365D]">
              {selectedOption.thesisQuote}
            </blockquote>

            <div className="mt-7 border-t border-slate-200 pt-6">
              <h4 className="font-sans text-[19px] font-bold text-[#1B365D]">
                Tres acciones cotidianas para hoy
              </h4>
              <ol className="mt-4 space-y-5">
                {selectedOption.actions.map((action, index) => (
                  <li key={action.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-[15px] font-bold text-white tabular-nums">
                      {index + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="text-[18px] font-bold leading-snug text-[#1B365D]">{action.title}</p>
                      <p className="text-[17px] leading-relaxed text-[#1B365D]/85">{action.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <div className="flex items-center gap-2 text-[16px] font-medium text-[#1B365D]/80">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Puedes volver a pulsar otra opción cuando lo desees.</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(selectedOption.suggestedTab, selectedOption.suggestedFaqId)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.98]"
              >
                <span>{selectedOption.suggestedTabLabel}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        )}
      </section>

      {/* Accesos directos sencillos */}
      <section aria-labelledby="quick-access-heading" className="space-y-4">
        <h2 id="quick-access-heading" className="text-[22px] font-bold text-[#1B365D] sm:text-[24px]">
          Explora las secciones de tu guía
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('preguntas')}
            className="flex min-h-[112px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]"
          >
            <div>
              <p className="text-[19px] font-bold text-[#1B365D]">14 Preguntas Clave</p>
              <p className="mt-1.5 text-[17px] leading-relaxed text-[#1B365D]/80">
                Respuestas claras sobre el duelo migratorio, la fe, la salud y la familia.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#2563EB]">
              Abrir preguntas <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('red')}
            className="flex min-h-[112px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]"
          >
            <div>
              <p className="text-[19px] font-bold text-[#1B365D]">Red Regional de Ayuda</p>
              <p className="mt-1.5 text-[17px] leading-relaxed text-[#1B365D]/80">
                Centros en Yaracuy y Lara, y líneas telefónicas gratuitas de apoyo emocional.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#2563EB]">
              Ver teléfonos y centros <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('espacio')}
            className="flex min-h-[112px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#2563EB]"
          >
            <div>
              <p className="text-[19px] font-bold text-[#1B365D]">Mi Espacio de Sentido</p>
              <p className="mt-1.5 text-[17px] leading-relaxed text-[#1B365D]/80">
                Tu libreta privada en este teléfono para gratitud, propósitos y contactos cercanos.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#2563EB]">
              Ir a mi libreta <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Tarjeta de Autoría y Respaldo Académico (EXCLUSIVA AL FINAL DE INICIO) */}
      <section
        aria-labelledby="authorship-heading"
        className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <p className="text-[15px] font-semibold text-[#2563EB]">
          Universidad Yacambú · Facultad de Humanidades · Psicología
        </p>
        <h2 id="authorship-heading" className="mt-1 text-[23px] font-bold text-[#1B365D] sm:text-[26px]">
          Autoría y Respaldo Académico
        </h2>

        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="shrink-0">
            {!authorImgError ? (
              <img
                src="/assets/aistudio/foto_vanessa_b0a65da6.jpg"
                alt="Retrato de María Vanessa Niazoa Alvarado, autora e investigadora"
                referrerPolicy="no-referrer"
                onError={() => setAuthorImgError(true)}
                className="h-32 w-32 rounded-full border-4 border-[#F8FAFC] object-cover object-top shadow-sm ring-2 ring-[#1B365D]/20 sm:h-36 sm:w-36"
              />
            ) : (
              <div
                aria-label="Iniciales de María Vanessa Niazoa Alvarado"
                className="flex h-32 w-32 items-center justify-center rounded-full bg-[#1B365D] font-serif text-3xl font-bold text-white ring-2 ring-[#1B365D]/20 sm:h-36 sm:w-36"
              >
                MN
              </div>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <p className="text-[17px] leading-[1.7] text-[#1B365D]/90 sm:text-[18px]">
              <strong>María Vanessa Niazoa Alvarado</strong> — Autora e Investigadora (Trabajo de Grado para optar al
              título de Licenciada en Psicología, Universidad Yacambú). Herramienta psicoeducativa comunitaria derivada
              de investigación científica sobre bienestar subjetivo y resiliencia en el adulto mayor. Contacto:{' '}
              <a
                href="mailto:niazoamariaa@gmail.com"
                className="font-semibold text-[#2563EB] underline decoration-[#2563EB]/40 underline-offset-4 hover:text-[#1D4ED8]"
              >
                niazoamariaa@gmail.com
              </a>
            </p>

            <div className="mt-5 flex justify-center sm:justify-start">
              <a
                href="mailto:niazoamariaa@gmail.com?subject=Consulta%20desde%20Sentido%20y%20Ra%C3%ADces"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#1B365D] px-6 py-3 text-[17px] font-semibold text-white transition-colors hover:bg-[#142947] active:scale-[0.98]"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Escribir a la autora</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

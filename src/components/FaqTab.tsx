import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqData';
import type { FaqCategory } from '../types';

interface FaqTabProps {
  initialOpenId?: number | null;
  onClearInitialOpen?: () => void;
}

const CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'todas', label: 'Todas (14)' },
  { id: 'duelo', label: 'Duelo y emociones' },
  { id: 'salud', label: 'Salud y soledad' },
  { id: 'proposito', label: 'Propósito y fe' },
  { id: 'familia', label: 'Familia y ayuda' },
];

export const FaqTab: React.FC<FaqTabProps> = ({ initialOpenId, onClearInitialOpen }) => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('todas');
  const [openIds, setOpenIds] = useState<number[]>(initialOpenId ? [initialOpenId] : [1]);

  useEffect(() => {
    if (initialOpenId) {
      setSelectedCategory('todas');
      setOpenIds((prev) => (prev.includes(initialOpenId) ? prev : [...prev, initialOpenId]));
      const element = document.getElementById(`faq-item-${initialOpenId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onClearInitialOpen?.();
    }
  }, [initialOpenId, onClearInitialOpen]);

  const filteredItems =
    selectedCategory === 'todas'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleItem = (id: number) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const allVisibleOpen =
    filteredItems.length > 0 && filteredItems.every((item) => openIds.includes(item.id));

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      const visibleSet = new Set(filteredItems.map((i) => i.id));
      setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      setOpenIds((prev) => Array.from(new Set([...prev, ...filteredItems.map((i) => i.id)])));
    }
  };

  return (
    <div className="space-y-7">
      <header className="space-y-3">
        <p className="text-[15px] font-semibold text-[#2563EB]">
          Psicoeducación basada en investigación · 14 respuestas claras
        </p>
        <h1 className="text-[26px] font-bold leading-tight text-[#1B365D] sm:text-[32px]">
          Preguntas Clave sobre el Duelo Migratorio y el Sentido de Vida
        </h1>
        <p className="max-w-3xl text-[17px] leading-[1.7] text-[#1B365D]/85 sm:text-[18px]">
          Pulsa cualquier pregunta para leer la orientación completa, elaborada con base en Viktor Frankl, Pauline
          Boss, Murray Bowen y las vivencias reales de madres y abuelas en Yaritagua.
        </p>
      </header>

      {/* Filtros interactivos sencillos */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar preguntas por tema"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-[16px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1B365D] text-white'
                    : 'border border-slate-200 bg-white text-[#1B365D] hover:border-[#2563EB]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="min-h-[44px] self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-[16px] font-semibold text-[#2563EB] transition-colors hover:bg-[#EFF6FF] whitespace-nowrap shrink-0 sm:self-auto"
        >
          {allVisibleOpen ? 'Cerrar todas' : 'Abrir todas'}
        </button>
      </div>

      {/* Acordeón de 14 preguntas */}
      <div className="divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white">
        {filteredItems.map((item) => {
          const isOpen = openIds.includes(item.id);
          const numberLabel = String(item.id).padStart(2, '0');
          return (
            <div key={item.id} id={`faq-item-${item.id}`} className="scroll-mt-6">
              <h2 className="font-sans">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[76px] w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F8FAFC] sm:px-7 sm:py-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 text-[18px] font-bold text-[#2563EB] tabular-nums">
                      {numberLabel}.
                    </span>
                    <div>
                      <span className="block text-[18px] font-bold leading-snug text-[#1B365D] sm:text-[19px]">
                        {item.question}
                      </span>
                      <span className="mt-1.5 block text-[14px] font-medium text-[#1B365D]/65">
                        {item.categoryLabel} · {item.theoreticalBasis}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isOpen ? 'bg-[#2563EB] text-white' : 'bg-[#F8FAFC] text-[#1B365D]'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </span>
                </button>
              </h2>

              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="bg-[#F8FAFC]/65 px-5 pb-7 pt-2 sm:px-14"
                >
                  <div className="space-y-4 text-[17px] leading-[1.72] text-[#1B365D]/92 sm:text-[18px]">
                    {item.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-[#2563EB]/20 bg-white p-5">
                    <p className="text-[15px] font-bold text-[#2563EB]">Orientación práctica para tu día</p>
                    <p className="mt-1.5 text-[17px] leading-relaxed text-[#1B365D]">{item.practicalTip}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

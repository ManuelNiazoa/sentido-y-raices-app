import React, { useEffect, useState } from 'react';
import { BookHeart, CheckCircle2, Lock, Phone, Plus, Save, Trash2 } from 'lucide-react';
import type { SavedReflection, SpaceStorageData, TrustedContact } from '../types';

const STORAGE_KEY = 'sentido_y_raices_mi_espacio_v1';

const DEFAULT_DATA: SpaceStorageData = {
  gratitude: '',
  purpose: '',
  contactsNote: '',
  contacts: [],
  history: [],
  lastSavedAt: null,
};

function loadSpaceData(): SpaceStorageData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<SpaceStorageData>;
    return {
      gratitude: typeof parsed.gratitude === 'string' ? parsed.gratitude : '',
      purpose: typeof parsed.purpose === 'string' ? parsed.purpose : '',
      contactsNote: typeof parsed.contactsNote === 'string' ? parsed.contactsNote : '',
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      lastSavedAt: typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : null,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

function formatDateTime(): string {
  return new Intl.DateTimeFormat('es-VE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date());
}

function formatShortDate(): string {
  return new Intl.DateTimeFormat('es-VE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

export const MySpaceTab: React.FC = () => {
  const [data, setData] = useState<SpaceStorageData>(() => loadSpaceData());
  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [contactError, setContactError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    if (!saveMessage) return;
    const timer = window.setTimeout(() => setSaveMessage(''), 4000);
    return () => window.clearTimeout(timer);
  }, [saveMessage]);

  const persistData = (nextData: SpaceStorageData) => {
    setData(nextData);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      // Storage quota or restricted mode fallback
    }
  };

  const handleAddContact = () => {
    const cleanName = newContactName.trim();
    const cleanPhone = newContactPhone.trim();
    const cleanRelation = newContactRelation.trim() || 'Persona de confianza';

    if (!cleanName || !cleanPhone) {
      setContactError('Por favor, escribe al menos el nombre y el número de teléfono.');
      return;
    }

    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 7) {
      setContactError('Escribe un número telefónico válido (por ejemplo: 0414-1234567).');
      return;
    }

    setContactError('');
    const contact: TrustedContact = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      relation: cleanRelation,
      phone: cleanPhone,
    };

    const updated: SpaceStorageData = {
      ...data,
      contacts: [...data.contacts, contact],
      lastSavedAt: formatDateTime(),
    };
    persistData(updated);
    setNewContactName('');
    setNewContactRelation('');
    setNewContactPhone('');
    setSaveMessage('Contacto de confianza guardado con botón de llamada rápida.');
  };

  const handleRemoveContact = (id: string) => {
    const updated: SpaceStorageData = {
      ...data,
      contacts: data.contacts.filter((c) => c.id !== id),
      lastSavedAt: formatDateTime(),
    };
    persistData(updated);
  };

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();

    let nextContacts = data.contacts;
    if (newContactName.trim() && newContactPhone.trim().replace(/\D/g, '').length >= 7) {
      nextContacts = [
        ...data.contacts,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: newContactName.trim(),
          relation: newContactRelation.trim() || 'Persona de confianza',
          phone: newContactPhone.trim(),
        },
      ];
      setNewContactName('');
      setNewContactRelation('');
      setNewContactPhone('');
      setContactError('');
    }

    let nextHistory: SavedReflection[] = data.history;
    const hasReflection = data.gratitude.trim().length > 0 || data.purpose.trim().length > 0;
    if (hasReflection) {
      const todayLabel = formatShortDate();
      const existingTodayIndex = data.history.findIndex((entry) => entry.dateLabel === todayLabel);
      const entry: SavedReflection = {
        id: existingTodayIndex >= 0 ? data.history[existingTodayIndex].id : String(Date.now()),
        dateLabel: todayLabel,
        gratitude: data.gratitude.trim(),
        purpose: data.purpose.trim(),
      };
      if (existingTodayIndex >= 0) {
        nextHistory = data.history.map((item, idx) => (idx === existingTodayIndex ? entry : item));
      } else {
        nextHistory = [entry, ...data.history].slice(0, 12);
      }
    }

    const updated: SpaceStorageData = {
      ...data,
      contacts: nextContacts,
      history: nextHistory,
      lastSavedAt: formatDateTime(),
    };
    persistData(updated);
    setSaveMessage('Tu espacio se guardó correctamente en este teléfono.');
  };

  const handleDeleteHistory = (id: string) => {
    const updated: SpaceStorageData = {
      ...data,
      history: data.history.filter((h) => h.id !== id),
    };
    persistData(updated);
  };

  const extractedNotePhone = data.contactsNote.match(/(\+?\d[\d\s-]{6,}\d)/)?.[0] ?? null;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#2563EB]">
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Bitácora privada · Guardada solo en tu teléfono, sin claves ni registros</span>
        </p>
        <h1 className="text-[26px] font-bold leading-tight text-[#1B365D] sm:text-[32px]">
          Mi Espacio de Sentido
        </h1>
        <p className="max-w-3xl text-[17px] leading-[1.7] text-[#1B365D]/85 sm:text-[18px]">
          Escribir por qué agradeces y qué pequeño propósito eliges hoy fortalece tu bienestar emocional. Además, aquí
          puedes tener siempre a mano los teléfonos de tus vecinos o familiares cercanos para llamarlos con un solo
          toque.
        </p>
      </header>

      <form onSubmit={handleSaveJournal} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Campo 1: Hoy agradezco por... */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <label
              htmlFor="field-gratitude"
              className="block font-serif text-[22px] font-bold text-[#1B365D]"
            >
              1. Hoy agradezco por...
            </label>
            <p className="mt-1.5 text-[16px] leading-relaxed text-[#1B365D]/75">
              El sol de la mañana, la salud, una llamada, tus alimentos o una conversación bonita.
            </p>
            <textarea
              id="field-gratitude"
              rows={4}
              value={data.gratitude}
              onChange={(e) => setData({ ...data, gratitude: e.target.value })}
              placeholder="Ejemplo: Agradezco por amanecer tranquila, por la llamada de mi hija y por el café con mi vecina..."
              className="mt-4 w-full rounded-2xl border border-slate-300 bg-[#F8FAFC] p-4 text-[17px] leading-relaxed text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </section>

          {/* Campo 2: Mi actividad o propósito para hoy... */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <label
              htmlFor="field-purpose"
              className="block font-serif text-[22px] font-bold text-[#1B365D]"
            >
              2. Mi actividad o propósito para hoy...
            </label>
            <p className="mt-1.5 text-[16px] leading-relaxed text-[#1B365D]/75">
              Caminar un rato, coser, cuidar las plantas, arreglarte, orar o visitar a alguien querido.
            </p>
            <textarea
              id="field-purpose"
              rows={4}
              value={data.purpose}
              onChange={(e) => setData({ ...data, purpose: e.target.value })}
              placeholder="Ejemplo: Hoy voy a regar las matas del patio, caminar 20 minutos y llamar a mi hermana..."
              className="mt-4 w-full rounded-2xl border border-slate-300 bg-[#F8FAFC] p-4 text-[17px] leading-relaxed text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </section>
        </div>

        {/* Campo 3: Teléfonos de mis vecinos o familiares cercanos de confianza */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7">
          <h2 className="text-[22px] font-bold text-[#1B365D]">
            3. Teléfonos de mis vecinos o familiares cercanos de confianza
          </h2>
          <p className="mt-1.5 text-[17px] leading-relaxed text-[#1B365D]/80">
            Guarda aquí a las personas cercanas a tu casa para tener un botón de llamada rápida ante cualquier
            necesidad o simplemente para conversar.
          </p>

          {/* Lista de contactos con botón de llamada rápida */}
          {data.contacts.length > 0 && (
            <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FAFC]">
              {data.contacts.map((contact) => {
                const telClean = contact.phone.replace(/[^\d+]/g, '');
                return (
                  <div
                    key={contact.id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-[19px] font-bold text-[#1B365D]">{contact.name}</p>
                      <p className="text-[16px] text-[#1B365D]/75">
                        {contact.relation} · <span className="font-semibold tabular-nums">{contact.phone}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <a
                        href={`tel:${telClean}`}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-[17px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:flex-initial"
                      >
                        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>Llamar rápido</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveContact(contact.id)}
                        aria-label={`Eliminar contacto ${contact.name}`}
                        className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white text-[#1B365D]/70 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Agregar nuevo contacto rápido */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="contact-name" className="block text-[16px] font-semibold text-[#1B365D]">
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="Ej. Sra. Carmen"
                className="mt-1.5 min-h-[50px] w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-[17px] text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-relation" className="block text-[16px] font-semibold text-[#1B365D]">
                Parentesco o sector
              </label>
              <input
                id="contact-relation"
                type="text"
                value={newContactRelation}
                onChange={(e) => setNewContactRelation(e.target.value)}
                placeholder="Ej. Vecina / Hermana"
                className="mt-1.5 min-h-[50px] w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-[17px] text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-[16px] font-semibold text-[#1B365D]">
                Número de teléfono
              </label>
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                placeholder="Ej. 0414-1234567"
                className="mt-1.5 min-h-[50px] w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-[17px] text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {contactError && (
            <p role="alert" className="mt-3 text-[16px] font-semibold text-red-700">
              {contactError}
            </p>
          )}

          <div className="mt-4">
            <button
              type="button"
              onClick={handleAddContact}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border-2 border-[#2563EB] bg-white px-5 py-2.5 text-[17px] font-semibold text-[#2563EB] transition-colors hover:bg-[#EFF6FF] active:scale-[0.98]"
            >
              <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Agregar contacto a mi lista</span>
            </button>
          </div>

          {/* Nota libre adicional de contactos / indicaciones */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <label htmlFor="field-contacts-note" className="block text-[17px] font-semibold text-[#1B365D]">
              Notas adicionales de teléfonos o direcciones cercanas (opcional)
            </label>
            <textarea
              id="field-contacts-note"
              rows={2}
              value={data.contactsNote}
              onChange={(e) => setData({ ...data, contactsNote: e.target.value })}
              placeholder="Ejemplo: Llave de repuesto en casa de mi hermana Rosa · 0412-0000000"
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-[#F8FAFC] p-4 text-[17px] leading-relaxed text-[#1B365D] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
            {extractedNotePhone && (
              <div className="mt-3">
                <a
                  href={`tel:${extractedNotePhone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#EFF6FF] px-4 py-2 text-[16px] font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Llamar al {extractedNotePhone}</span>
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Botón principal de guardar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#1B365D] px-8 py-3.5 text-[18px] font-bold text-white shadow-sm transition-colors hover:bg-[#142947] active:scale-[0.99] sm:w-auto"
          >
            <Save className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Guardar mi espacio</span>
          </button>

          {data.lastSavedAt && (
            <p className="text-[15px] text-[#1B365D]/70">
              Último guardado: {data.lastSavedAt}
            </p>
          )}
        </div>

        {saveMessage && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-[17px] font-semibold text-emerald-900"
          >
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>{saveMessage}</span>
          </div>
        )}
      </form>

      {/* Historial de agradecimientos y propósitos guardados */}
      {data.history.length > 0 && (
        <section aria-labelledby="history-heading" className="space-y-4 border-t border-slate-200 pt-8">
          <div className="flex items-center gap-2.5">
            <BookHeart className="h-6 w-6 shrink-0 text-[#2563EB]" aria-hidden="true" />
            <h2 id="history-heading" className="text-[22px] font-bold text-[#1B365D]">
              Mis notas guardadas
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.history.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[15px] font-semibold text-[#2563EB]">{entry.dateLabel}</p>
                    <button
                      type="button"
                      onClick={() => handleDeleteHistory(entry.id)}
                      aria-label={`Borrar nota del ${entry.dateLabel}`}
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1B365D]/50 hover:bg-slate-100 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  {entry.gratitude && (
                    <div>
                      <p className="text-[15px] font-bold text-[#1B365D]">Agradecí por:</p>
                      <p className="mt-0.5 text-[17px] leading-relaxed text-[#1B365D]/88">{entry.gratitude}</p>
                    </div>
                  )}
                  {entry.purpose && (
                    <div>
                      <p className="text-[15px] font-bold text-[#1B365D]">Mi propósito:</p>
                      <p className="mt-0.5 text-[17px] leading-relaxed text-[#1B365D]/88">{entry.purpose}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

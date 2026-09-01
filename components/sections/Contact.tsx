'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { site } from '@/lib/data/site';
import { apartments } from '@/lib/data/apartments';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Modal } from '@/components/ui/Modal';
import { Icon } from '@/components/ui/Icon';
import { SELECT_APARTMENT_EVENT } from '@/lib/events';

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  apartment: string;
  message: string;
  consent: boolean;
}

const empty: FormState = {
  firstName: '', lastName: '', phone: '', email: '', apartment: '', message: '', consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

export function Contact() {
  const { t, locale } = useI18n();
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, apartment: id }));
    };
    window.addEventListener(SELECT_APARTMENT_EVENT, handler);
    return () => window.removeEventListener(SELECT_APARTMENT_EVENT, handler);
  }, []);

  const set = (key: keyof FormState, value: string | boolean) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.firstName.trim()) e.firstName = t.contact.required;
    if (!form.lastName.trim()) e.lastName = t.contact.required;
    if (!form.phone.trim()) e.phone = t.contact.required;
    if (!form.email.trim()) e.email = t.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.contact.invalidEmail;
    if (!form.consent) e.consent = t.contact.mustConsent;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const apt = apartments.find((a) => a.id === form.apartment);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          locale,
          apartmentLabel: apt ? `Stan ${apt.number} (${apt.area} m²)` : t.contact.apartmentAny,
        }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  const inputCls = (field: keyof FormState) =>
    `w-full rounded-xl border bg-transparent px-4 py-3 text-sm transition focus:outline-none focus:ring-2 focus:ring-gold/50 ${
      errors[field] ? 'border-red-500' : 'border-mute focus:border-gold'
    }`;

  return (
    <section id="contact" className="container-x scroll-mt-24 py-24 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Left: copy + contact methods */}
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            lead={t.contact.lead}
            align="left"
          />
          <Reveal delay={0.1} className="flex flex-col gap-3">
            <a href={site.phoneHref} className="surface group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-gold">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <Icon name="phone" size={22} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-muted">{t.contact.callUs}</span>
                <span className="font-display text-lg font-semibold">{site.phone}</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="surface group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-gold">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <Icon name="mail" size={22} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-muted">Email</span>
                <span className="font-display text-lg font-semibold">{site.email}</span>
              </span>
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="surface group flex items-center gap-4 rounded-2xl border p-4 transition hover:border-gold">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <Icon name="whatsapp" size={22} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-muted">WhatsApp</span>
                <span className="font-display text-lg font-semibold">{site.phone}</span>
              </span>
            </a>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal direction="left">
          <form ref={formRef} onSubmit={submit} noValidate className="surface rounded-3xl border p-6 shadow-card sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t.contact.firstName} error={errors.firstName} required>
                <input className={inputCls('firstName')} value={form.firstName} onChange={(e) => set('firstName', e.target.value)} autoComplete="given-name" />
              </Field>
              <Field label={t.contact.lastName} error={errors.lastName} required>
                <input className={inputCls('lastName')} value={form.lastName} onChange={(e) => set('lastName', e.target.value)} autoComplete="family-name" />
              </Field>
              <Field label={t.contact.phone} error={errors.phone} required>
                <input type="tel" className={inputCls('phone')} value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
              </Field>
              <Field label={t.contact.email} error={errors.email} required>
                <input type="email" className={inputCls('email')} value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
              </Field>
            </div>

            <div className="mt-4">
              <Field label={t.contact.apartment}>
                <select className={inputCls('apartment')} value={form.apartment} onChange={(e) => set('apartment', e.target.value)}>
                  <option value="">{t.contact.apartmentAny}</option>
                  {apartments.filter((a) => a.status !== 'sold').map((a) => (
                    <option key={a.id} value={a.id}>
                      {t.apartments.number} {a.number} — {a.area} m² ({t.apartments[a.status]})
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-4">
              <Field label={t.contact.message}>
                <textarea
                  rows={4}
                  className={inputCls('message')}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                />
              </Field>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set('consent', e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-mute accent-gold"
              />
              <span className={errors.consent ? 'text-red-500' : 'text-muted'}>
                {t.contact.consent.split('{link}').flatMap((part, i) =>
                  i === 0
                    ? [part]
                    : [
                        <a
                          key="link"
                          href="/privatnost"
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="link-underline text-gold"
                        >
                          {t.contact.consentLink}
                        </a>,
                        part,
                      ]
                )}
              </span>
            </label>

            <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full text-sm disabled:opacity-60">
              {status === 'sending' ? t.contact.sending : t.contact.submit}
              {status !== 'sending' && <Icon name="arrow-right" size={16} />}
            </button>
          </form>
        </Reveal>
      </div>

      {/* Success modal */}
      <Modal open={status === 'success'} onClose={() => setStatus('idle')} size="max-w-md">
        <div className="flex flex-col items-center p-8 text-center sm:p-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 12 }}
            className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-emerald-500"
          >
            <Icon name="check" size={40} />
          </motion.div>
          <h3 className="mt-6 font-display text-2xl font-semibold">{t.contact.successTitle}</h3>
          <p className="mt-3 text-muted">{t.contact.successBody}</p>
          <button onClick={() => setStatus('idle')} className="btn-primary mt-7 text-sm">{t.contact.successClose}</button>
        </div>
      </Modal>

      {/* Error modal */}
      <Modal open={status === 'error'} onClose={() => setStatus('idle')} size="max-w-md">
        <div className="flex flex-col items-center p-8 text-center sm:p-10">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-red-500/15 text-red-500">
            <Icon name="close" size={40} />
          </div>
          <h3 className="mt-6 font-display text-2xl font-semibold">{t.contact.errorTitle}</h3>
          <p className="mt-3 text-muted">{t.contact.errorBody}</p>
          <a href={site.phoneHref} className="btn-primary mt-7 text-sm">
            <Icon name="phone" size={16} /> {site.phone}
          </a>
        </div>
      </Modal>
    </section>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

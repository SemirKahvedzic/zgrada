'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n/context';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';

export function ComingSoon() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setDone(true);
      setEmail('');
    } catch {
      setDone(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-x scroll-mt-24 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-cream shadow-card sm:px-12 sm:py-16">
          <div className="bg-grain absolute inset-0 opacity-40" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center"><span className="h-px w-6 bg-gold" />{t.coming.eyebrow}</span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">{t.coming.title}</h2>
            <p className="mt-4 text-cream/75">{t.coming.lead}</p>

            {done ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-5 py-3 text-sm font-medium text-emerald-400"
              >
                <Icon name="check" size={18} /> {t.newsletter.success}
              </motion.p>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="flex-1 rounded-full border border-cream/25 bg-cream/10 px-5 py-3.5 text-sm text-cream placeholder:text-cream/50 focus:border-gold focus:outline-none"
                />
                <button type="submit" disabled={loading} className="btn-primary text-sm disabled:opacity-60">
                  {t.coming.notify}
                  <Icon name="arrow-right" size={16} />
                </button>
              </form>
            )}
            <p className="mt-4 text-xs text-cream/50">{t.newsletter.consent}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

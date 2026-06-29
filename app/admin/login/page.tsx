'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        router.replace('/admin');
        router.refresh();
      } else {
        setError('Pogrešno korisničko ime ili lozinka.');
      }
    } catch {
      setError('Greška pri prijavi. Pokušajte ponovo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[var(--bg)] px-4">
      <form onSubmit={submit} className="surface w-full max-w-sm rounded-3xl border p-8 shadow-card">
        <div className="mb-8 text-center">
          <div className="font-display text-3xl font-semibold tracking-[0.2em] text-gold">ELLE</div>
          <div className="text-[0.6rem] uppercase tracking-[0.5em] text-muted">Residence · Admin</div>
        </div>

        <label className="mb-4 block">
          <span className="mb-1.5 block text-sm font-medium">Korisničko ime</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl border border-mute bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
            autoComplete="username"
            required
          />
        </label>
        <label className="mb-2 block">
          <span className="mb-1.5 block text-sm font-medium">Lozinka</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-mute bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className="mb-2 text-sm text-red-500">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary mt-4 w-full text-sm disabled:opacity-60">
          {loading ? 'Prijava…' : 'Prijavi se'}
          {!loading && <Icon name="arrow-right" size={16} />}
        </button>
        <a href="/" className="mt-4 block text-center text-xs text-muted hover:text-current">← Nazad na stranicu</a>
      </form>
    </main>
  );
}

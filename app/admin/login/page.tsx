'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token } = await login(email, password);
      localStorage.setItem('hexora_admin_token', token);
      router.push('/admin/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-20">
      <span className="font-mono text-xs uppercase tracking-widest text-hexgold">Admin</span>
      <h1 className="mt-3 font-display text-3xl font-semibold text-hextext">Masuk ke panel admin</h1>
      <p className="mt-2 text-sm text-hextext-muted">
        Kelola postingan dan pengaturan situs Hexora Community.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-hextext-muted">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-hexline bg-hexbg-panel px-4 py-2.5 text-sm text-hextext outline-none focus:border-hexgold"
            placeholder="admin@hexora.gg"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-hextext-muted">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-hexline bg-hexbg-panel px-4 py-2.5 text-sm text-hextext outline-none focus:border-hexgold"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <p className="rounded-lg border border-red-900/50 bg-red-950/40 px-4 py-2.5 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-hexgold px-4 py-2.5 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft disabled:opacity-60"
        >
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </section>
  );
}

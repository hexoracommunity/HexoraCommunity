'use client';

import { useEffect, useState } from 'react';
import { getMinecraftStatus, type MinecraftStatus } from '@/lib/api';

export default function MinecraftWidget({ address }: { address?: string }) {
  const [status, setStatus] = useState<MinecraftStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await getMinecraftStatus();
        if (active) setStatus(data);
      } catch {
        if (active) setStatus(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, 30000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div id="server" className="rounded-2xl border border-hexline bg-hexbg-panel p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-hextext">Server Minecraft</h3>
        <span
          className={`flex items-center gap-2 font-mono text-xs uppercase tracking-wider ${
            status?.online ? 'text-emerald-400' : 'text-hextext-muted'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${status?.online ? 'bg-emerald-400' : 'bg-hextext-muted'}`}
          />
          {loading ? 'Memuat...' : status?.online ? 'Online' : 'Offline'}
        </span>
      </div>

      <div className="mb-5 flex items-center justify-between rounded-lg border border-hexline bg-hexbg px-4 py-3">
        <span className="font-mono text-sm text-hextext-muted">{address}</span>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(address || '')}
          className="font-mono text-xs uppercase tracking-wider text-hexgold transition hover:text-hexgold-soft"
        >
          Salin IP
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="hex-clip flex flex-col items-center justify-center bg-hexbg py-6">
          <span className="font-display text-3xl font-semibold text-hexgold">
            {status?.players.online ?? '—'}
          </span>
          <span className="mt-1 font-mono text-[11px] uppercase tracking-widest text-hextext-muted">
            Player Online
          </span>
        </div>
        <div className="hex-clip flex flex-col items-center justify-center bg-hexbg py-6">
          <span className="font-display text-3xl font-semibold text-hexviolet-soft">
            {status?.players.max ?? '—'}
          </span>
          <span className="mt-1 font-mono text-[11px] uppercase tracking-widest text-hextext-muted">
            Slot Maksimal
          </span>
        </div>
      </div>

      {status?.players.list && status.players.list.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-hextext-muted">
            Sedang bermain
          </p>
          <div className="flex flex-wrap gap-2">
            {status.players.list.map((name) => (
              <span
                key={name}
                className="rounded-full border border-hexline bg-hexbg px-3 py-1 text-xs text-hextext"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      )}

      {status?.version && (
        <p className="mt-4 text-xs text-hextext-muted">Versi server: {status.version}</p>
      )}
    </div>
  );
}

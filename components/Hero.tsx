import type { Settings } from '@/lib/api';
import HexPattern from './HexPattern';

export default function Hero({ settings }: { settings: Settings | null }) {
  const siteName = settings?.siteName || 'HEXORA COMMUNITY';
  const tagline = settings?.tagline || 'Bangun. Bertahan. Berkembang bersama.';
  const inviteUrl = settings?.discordInviteUrl || '#';

  return (
    <section className="relative overflow-hidden border-b border-hexline">
      <HexPattern />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-hexviolet/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-28 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-hexline bg-hexbg-panel px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-hexgold">
          Discord aktif 24/7 &middot; Server Minecraft online
        </span>

        <h1 className="mx-auto mt-8 max-w-3xl font-display text-5xl font-semibold leading-tight text-hextext sm:text-6xl">
          {siteName}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-hextext-muted">
          {tagline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={inviteUrl}
            target="_blank"
            rel="noreferrer"
            className="hex-clip w-full bg-hexgold px-8 py-4 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft sm:w-auto"
          >
            Gabung Discord Sekarang
          </a>
          <a
            href="#server"
            className="w-full rounded-md border border-hexline px-8 py-4 text-sm font-semibold text-hextext transition hover:border-hexgold hover:text-hexgold sm:w-auto"
          >
            Lihat Status Server
          </a>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import type { Settings } from '@/lib/api';

export default function Footer({ settings }: { settings: Settings | null }) {
  const siteName = settings?.siteName || 'HEXORA COMMUNITY';
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hexline bg-hexbg-panel/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-hextext">{siteName}</p>
          <p className="mt-1 text-sm text-hextext-muted">
            {settings?.tagline || 'Bangun. Bertahan. Berkembang bersama.'}
          </p>
        </div>

        <div className="flex gap-6 text-sm text-hextext-muted">
          <Link href="/" className="transition hover:text-hextext">Beranda</Link>
          <Link href="/posts" className="transition hover:text-hextext">Berita</Link>
          <a
            href={settings?.discordInviteUrl || '#'}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-hextext"
          >
            Discord
          </a>
          <Link href="/admin/login" className="transition hover:text-hextext">Admin</Link>
        </div>
      </div>
      <div className="border-t border-hexline py-4 text-center text-xs text-hextext-muted">
        © {year} {siteName}. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}

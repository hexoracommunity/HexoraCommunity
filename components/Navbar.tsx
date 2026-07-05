import Link from 'next/link';
import Image from 'next/image';
import { assetUrl } from '@/lib/config';
import type { Settings } from '@/lib/api';

export default function Navbar({ settings }: { settings: Settings | null }) {
  const siteName = settings?.siteName || 'HEXORA COMMUNITY';
  const inviteUrl = settings?.discordInviteUrl || '#';

  return (
    <header className="sticky top-0 z-50 border-b border-hexline bg-hexbg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          {settings?.logoUrl ? (
            <Image
              src={assetUrl(settings.logoUrl)}
              alt={siteName}
              width={36}
              height={36}
              className="hex-clip h-9 w-9 object-cover"
            />
          ) : (
            <span className="hex-clip flex h-9 w-9 items-center justify-center bg-hexgold text-sm font-bold text-hexbg">
              HX
            </span>
          )}
          <span className="font-display text-lg font-semibold tracking-wide text-hextext">
            {siteName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-hextext-muted md:flex">
          <Link href="/#tentang" className="transition hover:text-hextext">Tentang</Link>
          <Link href="/#server" className="transition hover:text-hextext">Server</Link>
          <Link href="/posts" className="transition hover:text-hextext">Berita</Link>
          <Link href="/#discord" className="transition hover:text-hextext">Discord</Link>
        </nav>

        <a
          href={inviteUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-md bg-hexgold px-4 py-2 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft"
        >
          Gabung Discord
        </a>
      </div>
    </header>
  );
}

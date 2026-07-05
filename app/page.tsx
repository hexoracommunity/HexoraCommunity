import Hero from '@/components/Hero';
import DiscordWidget from '@/components/DiscordWidget';
import MinecraftWidget from '@/components/MinecraftWidget';
import PostCard from '@/components/PostCard';
import { getPosts, getSettings } from '@/lib/api';
import Link from 'next/link';

const FEATURES = [
  {
    label: 'Komunitas Aktif',
    desc: 'Ratusan member ngobrol tiap hari di Discord — dari sharing build, event, sampai giveaway rutin.',
  },
  {
    label: 'Server Survival Stabil',
    desc: 'Uptime tinggi, anti-grief, dan backup berkala supaya progress build kamu selalu aman.',
  },
  {
    label: 'Event & Giveaway',
    desc: 'Kompetisi build, war event, dan giveaway item rutin diadakan untuk seluruh member.',
  },
  {
    label: 'Tim Support Responsif',
    desc: 'Ada kendala teknis atau laporan pelanggaran? Tim moderator siap bantu lewat Discord.',
  },
];

export default async function HomePage() {
  const [settings, posts] = await Promise.all([
    getSettings().catch(() => null),
    getPosts().catch(() => []),
  ]);

  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <Hero settings={settings} />

      {/* About */}
      <section id="tentang" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-hexgold">
              Tentang Hexora
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-hextext sm:text-4xl">
              Tempat kumpul pemain Minecraft yang serius bermain, santai mengobrol.
            </h2>
            <p className="mt-5 text-hextext-muted">
              Hexora Community lahir dari keinginan sederhana: punya server survival yang stabil
              dan komunitas Discord yang hidup, tanpa drama. Setiap member punya suara dalam
              menentukan arah event dan pengembangan server berikutnya.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-hexline bg-hexbg-panel p-5 transition hover:border-hexgold/50"
              >
                <p className="font-display text-sm font-semibold text-hextext">{f.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-hextext-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discord + Minecraft live status */}
      <section className="border-y border-hexline bg-hexbg-panel/30">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-10 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-hexviolet-soft">
              Status Langsung
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-hextext sm:text-4xl">
              Cek server sebelum login
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <DiscordWidget settings={settings} />
            <MinecraftWidget address={settings?.minecraftAddress} />
          </div>
        </div>
      </section>

      {/* Latest posts */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-hexgold">
              Update Terbaru
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-hextext sm:text-4xl">
              Berita &amp; pengumuman
            </h2>
          </div>
          <Link
            href="/posts"
            className="hidden text-sm font-semibold text-hexviolet-soft transition hover:text-hexgold md:block"
          >
            Lihat semua →
          </Link>
        </div>

        {latestPosts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-hexline p-10 text-center text-sm text-hextext-muted">
            Belum ada postingan. Masuk ke panel admin untuk membuat postingan pertama.
          </p>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link href="/posts" className="text-sm font-semibold text-hexviolet-soft">
            Lihat semua berita →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-hexline">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="font-display text-3xl font-semibold text-hextext sm:text-4xl">
            Siap gabung Hexora?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-hextext-muted">
            Klik satu tombol, langsung terhubung ke Discord dan mulai kenalan dengan komunitas.
          </p>
          <a
            href={settings?.discordInviteUrl || '#'}
            target="_blank"
            rel="noreferrer"
            className="hex-clip mt-8 inline-block bg-hexgold px-10 py-4 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft"
          >
            Gabung Discord Sekarang
          </a>
        </div>
      </section>
    </>
  );
}

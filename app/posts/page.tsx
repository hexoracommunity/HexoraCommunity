import PostCard from '@/components/PostCard';
import { getPosts } from '@/lib/api';

export const metadata = {
  title: 'Berita & Pengumuman — Hexora Community',
};

export default async function PostsPage() {
  const posts = await getPosts().catch(() => []);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <span className="font-mono text-xs uppercase tracking-widest text-hexgold">
        Berita &amp; Pengumuman
      </span>
      <h1 className="mt-3 font-display text-4xl font-semibold text-hextext">
        Semua update Hexora Community
      </h1>
      <p className="mt-3 max-w-xl text-hextext-muted">
        Event, giveaway, maintenance server, dan pengumuman resmi lainnya ada di sini.
      </p>

      {posts.length > 0 ? (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-12 rounded-xl border border-dashed border-hexline p-10 text-center text-sm text-hextext-muted">
          Belum ada postingan.
        </p>
      )}
    </section>
  );
}

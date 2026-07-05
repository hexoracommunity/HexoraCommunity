import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost } from '@/lib/api';
import { assetUrl } from '@/lib/config';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id).catch(() => null);

  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link href="/posts" className="text-sm text-hexviolet-soft transition hover:text-hexgold">
        ← Semua berita
      </Link>

      <span className="mt-6 block font-mono text-xs uppercase tracking-widest text-hexgold">
        {formatDate(post.createdAt)} &middot; Oleh {post.author}
      </span>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-hextext">
        {post.title}
      </h1>

      {post.imageUrl && (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-hexline">
          <Image src={assetUrl(post.imageUrl)} alt={post.title} fill className="object-cover" />
        </div>
      )}

      <div className="prose prose-invert mt-8 max-w-none whitespace-pre-line text-base leading-relaxed text-hextext-muted">
        {post.content}
      </div>
    </article>
  );
}

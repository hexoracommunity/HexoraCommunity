import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/api';
import { assetUrl } from '@/lib/config';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-hexline bg-hexbg-panel transition hover:border-hexgold/60"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-hexbg-raised">
        {post.imageUrl ? (
          <Image
            src={assetUrl(post.imageUrl)}
            alt={post.title}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-sm text-hextext-muted">
            HEXORA
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="font-mono text-[11px] uppercase tracking-widest text-hexgold">
          {formatDate(post.createdAt)}
        </span>
        <h3 className="mt-2 font-display text-lg font-semibold text-hextext group-hover:text-hexgold">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-hextext-muted">
          {post.excerpt}
        </p>
        <span className="mt-4 text-xs text-hextext-muted">Oleh {post.author}</span>
      </div>
    </Link>
  );
}

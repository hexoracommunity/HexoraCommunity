'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  getPosts,
  getSettings,
  createPost,
  deletePost,
  updateSettings,
  uploadLogo,
  type Post,
  type Settings,
} from '@/lib/api';
import { assetUrl } from '@/lib/config';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [tab, setTab] = useState<'posts' | 'settings'>('posts');

  const [postTitle, setPostTitle] = useState('');
  const [postExcerpt, setPostExcerpt] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postAuthor, setPostAuthor] = useState('Hexora Team');
  const [postImage, setPostImage] = useState<File | null>(null);
  const [postSaving, setPostSaving] = useState(false);
  const [postMessage, setPostMessage] = useState('');

  const [siteName, setSiteName] = useState('');
  const [tagline, setTagline] = useState('');
  const [discordServerId, setDiscordServerId] = useState('');
  const [discordInviteUrl, setDiscordInviteUrl] = useState('');
  const [minecraftAddress, setMinecraftAddress] = useState('');
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    const t = localStorage.getItem('hexora_admin_token');
    if (!t) {
      router.push('/admin/login');
      return;
    }
    setToken(t);
  }, [router]);

  useEffect(() => {
    if (!token) return;
    refreshPosts();
    getSettings().then((s) => {
      setSettings(s);
      setSiteName(s.siteName);
      setTagline(s.tagline);
      setDiscordServerId(s.discordServerId);
      setDiscordInviteUrl(s.discordInviteUrl);
      setMinecraftAddress(s.minecraftAddress);
    });
  }, [token]);

  async function refreshPosts() {
    const data = await getPosts().catch(() => []);
    setPosts(data);
  }

  function logout() {
    localStorage.removeItem('hexora_admin_token');
    router.push('/admin/login');
  }

  async function handleCreatePost(e: FormEvent) {
    e.preventDefault();
    if (!token) return;
    setPostSaving(true);
    setPostMessage('');

    const formData = new FormData();
    formData.append('title', postTitle);
    formData.append('excerpt', postExcerpt);
    formData.append('content', postContent);
    formData.append('author', postAuthor);
    if (postImage) formData.append('image', postImage);

    try {
      await createPost(token, formData);
      setPostMessage('Postingan berhasil dipublikasikan.');
      setPostTitle('');
      setPostExcerpt('');
      setPostContent('');
      setPostImage(null);
      refreshPosts();
    } catch (err) {
      setPostMessage(err instanceof Error ? err.message : 'Gagal membuat postingan.');
    } finally {
      setPostSaving(false);
    }
  }

  async function handleDeletePost(id: string) {
    if (!token) return;
    if (!confirm('Hapus postingan ini?')) return;
    await deletePost(token, id);
    refreshPosts();
  }

  async function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSettingsSaving(true);
    setSettingsMessage('');
    try {
      const updated = await updateSettings(token, {
        siteName,
        tagline,
        discordServerId,
        discordInviteUrl,
        minecraftAddress,
      });
      setSettings(updated);
      setSettingsMessage('Pengaturan berhasil disimpan.');
    } catch (err) {
      setSettingsMessage(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan.');
    } finally {
      setSettingsSaving(false);
    }
  }

  async function handleUploadLogo() {
    if (!token || !logoFile) return;
    setSettingsSaving(true);
    setSettingsMessage('');
    try {
      const updated = await uploadLogo(token, logoFile);
      setSettings(updated);
      setLogoFile(null);
      setSettingsMessage('Logo berhasil diperbarui.');
    } catch (err) {
      setSettingsMessage(err instanceof Error ? err.message : 'Gagal mengunggah logo.');
    } finally {
      setSettingsSaving(false);
    }
  }

  if (!token) return null;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-hexgold">
            Panel Admin
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-hextext">
            Kelola Hexora Community
          </h1>
        </div>
        <button
          onClick={logout}
          className="rounded-lg border border-hexline px-4 py-2 text-sm text-hextext-muted transition hover:border-hexgold hover:text-hexgold"
        >
          Keluar
        </button>
      </div>

      <div className="mb-8 flex gap-2 border-b border-hexline">
        {(['posts', 'settings'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-semibold transition ${
              tab === t
                ? 'border-b-2 border-hexgold text-hexgold'
                : 'text-hextext-muted hover:text-hextext'
            }`}
          >
            {t === 'posts' ? 'Postingan' : 'Pengaturan Situs'}
          </button>
        ))}
      </div>

      {tab === 'posts' && (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <form
            onSubmit={handleCreatePost}
            className="space-y-4 rounded-2xl border border-hexline bg-hexbg-panel p-6"
          >
            <h2 className="font-display text-lg font-semibold text-hextext">Buat postingan baru</h2>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Judul</label>
              <input
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">
                Ringkasan singkat (opsional)
              </label>
              <input
                value={postExcerpt}
                onChange={(e) => setPostExcerpt(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Isi postingan</label>
              <textarea
                required
                rows={6}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Penulis</label>
              <input
                value={postAuthor}
                onChange={(e) => setPostAuthor(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Gambar (opsional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPostImage(e.target.files?.[0] || null)}
                className="w-full text-sm text-hextext-muted file:mr-3 file:rounded-md file:border-0 file:bg-hexline file:px-3 file:py-1.5 file:text-xs file:text-hextext"
              />
            </div>

            {postMessage && <p className="text-sm text-hexgold">{postMessage}</p>}

            <button
              type="submit"
              disabled={postSaving}
              className="w-full rounded-lg bg-hexgold px-4 py-2.5 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft disabled:opacity-60"
            >
              {postSaving ? 'Mempublikasikan...' : 'Publikasikan'}
            </button>
          </form>

          <div className="thin-scroll max-h-[640px] space-y-3 overflow-y-auto">
            <h2 className="font-display text-lg font-semibold text-hextext">
              Semua postingan ({posts.length})
            </h2>
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-hexline bg-hexbg-panel p-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-hextext">{post.title}</p>
                  <p className="text-xs text-hextext-muted">
                    {new Date(post.createdAt).toLocaleDateString('id-ID')}
                  </p>
                </div>
                <button
                  onClick={() => handleDeletePost(post.id)}
                  className="shrink-0 rounded-md border border-red-900/50 px-3 py-1.5 text-xs text-red-300 transition hover:bg-red-950/40"
                >
                  Hapus
                </button>
              </div>
            ))}
            {posts.length === 0 && (
              <p className="rounded-xl border border-dashed border-hexline p-6 text-center text-sm text-hextext-muted">
                Belum ada postingan.
              </p>
            )}
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleSaveSettings}
            className="space-y-4 rounded-2xl border border-hexline bg-hexbg-panel p-6"
          >
            <h2 className="font-display text-lg font-semibold text-hextext">Informasi situs</h2>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Nama situs</label>
              <input
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Tagline</label>
              <input
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">
                Discord Server ID (untuk widget)
              </label>
              <input
                value={discordServerId}
                onChange={(e) => setDiscordServerId(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Link invite Discord</label>
              <input
                value={discordInviteUrl}
                onChange={(e) => setDiscordInviteUrl(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-hextext-muted">Alamat server Minecraft</label>
              <input
                value={minecraftAddress}
                onChange={(e) => setMinecraftAddress(e.target.value)}
                className="w-full rounded-lg border border-hexline bg-hexbg px-3 py-2 text-sm text-hextext outline-none focus:border-hexgold"
                placeholder="play.hexora.gg"
              />
            </div>

            {settingsMessage && <p className="text-sm text-hexgold">{settingsMessage}</p>}

            <button
              type="submit"
              disabled={settingsSaving}
              className="w-full rounded-lg bg-hexgold px-4 py-2.5 text-sm font-semibold text-hexbg transition hover:bg-hexgold-soft disabled:opacity-60"
            >
              {settingsSaving ? 'Menyimpan...' : 'Simpan pengaturan'}
            </button>
          </form>

          <div className="space-y-4 rounded-2xl border border-hexline bg-hexbg-panel p-6">
            <h2 className="font-display text-lg font-semibold text-hextext">Logo situs</h2>

            <div className="flex items-center gap-4">
              {settings?.logoUrl ? (
                <Image
                  src={assetUrl(settings.logoUrl)}
                  alt="Logo saat ini"
                  width={64}
                  height={64}
                  className="hex-clip h-16 w-16 object-cover"
                />
              ) : (
                <div className="hex-clip flex h-16 w-16 items-center justify-center bg-hexbg font-display text-xs text-hextext-muted">
                  HX
                </div>
              )}
              <p className="text-xs text-hextext-muted">Logo tampil di navbar dan footer.</p>
            </div>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-hextext-muted file:mr-3 file:rounded-md file:border-0 file:bg-hexline file:px-3 file:py-1.5 file:text-xs file:text-hextext"
            />

            <button
              onClick={handleUploadLogo}
              disabled={!logoFile || settingsSaving}
              className="w-full rounded-lg border border-hexgold px-4 py-2.5 text-sm font-semibold text-hexgold transition hover:bg-hexgold hover:text-hexbg disabled:opacity-40"
            >
              Unggah logo baru
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

import { API_URL } from './config';

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  imageUrl: string;
  createdAt: string;
  updatedAt?: string;
};

export type Settings = {
  siteName: string;
  tagline: string;
  logoUrl: string;
  discordServerId: string;
  discordInviteUrl: string;
  minecraftAddress: string;
};

export type MinecraftStatus = {
  online: boolean;
  players: { online: number; max: number; list: string[] };
  version: string | null;
  motd: string | null;
  address: string;
  error?: string;
};

async function handle(res: Response) {
  if (!res.ok) {
    let message = `Permintaan gagal (${res.status})`;
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
  return res.json();
}

// --- Public reads ---

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/api/posts`, { cache: 'no-store' });
  return handle(res);
}

export async function getPost(id: string): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, { cache: 'no-store' });
  return handle(res);
}

export async function getSettings(): Promise<Settings> {
  const res = await fetch(`${API_URL}/api/settings`, { cache: 'no-store' });
  return handle(res);
}

export async function getMinecraftStatus(): Promise<MinecraftStatus> {
  const res = await fetch(`${API_URL}/api/minecraft/status`, { cache: 'no-store' });
  return handle(res);
}

// --- Auth ---

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return handle(res) as Promise<{ token: string; email: string }>;
}

// --- Admin writes (require token) ---

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export async function createPost(token: string, formData: FormData): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts`, {
    method: 'POST',
    headers: authHeaders(token),
    body: formData,
  });
  return handle(res);
}

export async function updatePost(token: string, id: string, formData: FormData): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: formData,
  });
  return handle(res);
}

export async function deletePost(token: string, id: string) {
  const res = await fetch(`${API_URL}/api/posts/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  return handle(res);
}

export async function updateSettings(token: string, payload: Partial<Settings>): Promise<Settings> {
  const res = await fetch(`${API_URL}/api/settings`, {
    method: 'PUT',
    headers: { ...authHeaders(token), 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handle(res);
}

export async function uploadLogo(token: string, file: File): Promise<Settings> {
  const formData = new FormData();
  formData.append('logo', file);
  const res = await fetch(`${API_URL}/api/settings/logo`, {
    method: 'POST',
    headers: authHeaders(token),
    body: formData,
  });
  return handle(res);
}

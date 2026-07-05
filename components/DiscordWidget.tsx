import type { Settings } from '@/lib/api';

export default function DiscordWidget({ settings }: { settings: Settings | null }) {
  const serverId = settings?.discordServerId;
  const inviteUrl = settings?.discordInviteUrl || '#';

  return (
    <div id="discord" className="rounded-2xl border border-hexline bg-hexbg-panel p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-hextext">Server Discord</h3>
        <a
          href={inviteUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs uppercase tracking-wider text-hexviolet-soft transition hover:text-hexgold"
        >
          Buka Invite →
        </a>
      </div>

      {serverId ? (
        <iframe
          src={`https://discord.com/widget?id=${serverId}&theme=dark`}
          width="100%"
          height="380"
          allowTransparency
          frameBorder="0"
          sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          title="Widget Discord Hexora Community"
          className="w-full rounded-lg"
        />
      ) : (
        <p className="rounded-lg border border-dashed border-hexline p-6 text-sm text-hextext-muted">
          Widget Discord belum dikonfigurasi. Set ID server di panel admin (Server Settings →
          Widget → aktifkan, lalu salin Server ID).
        </p>
      )}
    </div>
  );
}

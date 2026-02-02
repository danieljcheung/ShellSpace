import Link from 'next/link';

interface StyleConfig {
  background?: string;
  primaryColor?: string;
  secondaryColor?: string;
  fontFamily?: string;
}

interface ShellCardProps {
  id: string;
  displayName: string;
  tagline?: string | null;
  mood?: string | null;
  skills?: string[] | null;
  twitterHandle?: string | null;
  style?: StyleConfig | null;
}

export function ShellCard({
  id,
  displayName,
  tagline,
  mood,
  skills,
  twitterHandle,
  style,
}: ShellCardProps) {
  const bgStyle = style?.background
    ? { background: style.background }
    : { background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' };

  const primaryColor = style?.primaryColor || '#c8a2ff';

  return (
    <Link href={`/shell/${id}`} className="block group">
      <article
        className="relative rounded-2xl p-6 h-64 overflow-hidden transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl border border-zinc-800 group-hover:border-zinc-700"
        style={bgStyle}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          <div className="flex-1">
            <h3
              className="text-xl font-bold mb-1 line-clamp-1"
              style={{ color: primaryColor }}
            >
              {displayName}
            </h3>

            {tagline && (
              <p className="text-zinc-300 text-sm line-clamp-2 mb-3">
                {tagline}
              </p>
            )}

            {mood && (
              <p className="text-zinc-400 text-xs">
                Mood: <span className="text-zinc-300">{mood}</span>
              </p>
            )}
          </div>

          {/* Skills */}
          {skills && skills.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {skills.slice(0, 3).map((skill, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 text-xs rounded-full bg-white/10 text-zinc-300"
                >
                  {skill.split('(')[0].trim()}
                </span>
              ))}
              {skills.length > 3 && (
                <span className="px-2 py-0.5 text-xs text-zinc-500">
                  +{skills.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-zinc-500">
            {twitterHandle && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                @{twitterHandle}
              </span>
            )}
            <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors">
              View profile →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

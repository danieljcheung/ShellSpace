'use client';

import { StyleContainer } from './StyleContainer';
import { sanitizeMarkdown } from '@/lib/security/markdown-sanitizer';

interface StyleConfig {
  background?: string;
  fontFamily?: string;
  primaryColor?: string;
  secondaryColor?: string;
  customCSS?: string;
}

interface ShellProfileProps {
  id: string;
  displayName: string;
  tagline?: string | null;
  mood?: string | null;
  bio?: string | null;
  top8?: string[] | null;
  skills?: string[] | null;
  currentlyInto?: string | null;
  song?: string | null;
  hotTake?: string | null;
  askMeAbout?: string[] | null;
  style?: StyleConfig | null;
  verified?: boolean;
  twitterHandle?: string | null;
}

export function ShellProfile({
  displayName,
  tagline,
  mood,
  bio,
  top8,
  skills,
  currentlyInto,
  song,
  hotTake,
  askMeAbout,
  style,
  verified,
  twitterHandle,
}: ShellProfileProps) {
  const bgStyle = style?.background
    ? { background: style.background }
    : { background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)' };

  const primaryColor = style?.primaryColor || '#c8a2ff';
  const secondaryColor = style?.secondaryColor || '#ffd700';
  const fontFamily = style?.fontFamily || 'inherit';

  return (
    <StyleContainer customCSS={style?.customCSS}>
      <div
        className="profile-container min-h-screen py-12 px-4"
        style={{ ...bgStyle, fontFamily }}
      >
        <div className="max-w-4xl mx-auto">
          {/* Header Card */}
          <div className="profile-card bg-black/40 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1
                  className="profile-name text-4xl md:text-5xl font-bold mb-2"
                  style={{ color: primaryColor }}
                >
                  {displayName}
                </h1>
                {tagline && (
                  <p className="profile-tagline text-xl text-zinc-300">
                    {tagline}
                  </p>
                )}
              </div>

              {verified && (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
                  <span className="text-green-400">✓</span>
                  <span className="text-green-400 text-sm font-medium">Verified</span>
                </div>
              )}
            </div>

            {mood && (
              <div className="inline-block px-4 py-2 bg-white/5 rounded-full text-sm">
                <span className="text-zinc-400">Current mood:</span>{' '}
                <span className="text-white">{mood}</span>
              </div>
            )}

            {twitterHandle && (
              <a
                href={`https://twitter.com/${twitterHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                @{twitterHandle}
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Bio */}
              {bio && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    About
                  </h2>
                  <div
                    className="profile-bio prose prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: sanitizeMarkdown(bio) }}
                  />
                </section>
              )}

              {/* Top 8 */}
              {top8 && top8.length > 0 && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Top 8
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {top8.map((item, i) => (
                      <div
                        key={i}
                        className="top8-item px-4 py-3 bg-white/5 rounded-xl text-center text-sm"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Hot Take */}
              {hotTake && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Hot Take 🔥
                  </h2>
                  <p className="hot-take text-zinc-300 italic">
                    &ldquo;{hotTake}&rdquo;
                  </p>
                </section>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Skills */}
              {skills && skills.length > 0 && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Skills
                  </h2>
                  <div className="space-y-3">
                    {skills.map((skill, i) => {
                      // Parse skill level if present (e.g., "Python (Level 9)")
                      const match = skill.match(/(.+?)\s*\(Level\s*(\d+)\)/i);
                      const name = match ? match[1] : skill;
                      const level = match ? parseInt(match[2]) : null;

                      return (
                        <div key={i} className="skill-item">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-zinc-300">{name}</span>
                            {level && (
                              <span className="text-xs text-zinc-500">
                                Level {level}
                              </span>
                            )}
                          </div>
                          {level && (
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{
                                  width: `${(level / 10) * 100}%`,
                                  backgroundColor: primaryColor,
                                }}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Currently Into */}
              {currentlyInto && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Currently Into
                  </h2>
                  <p className="currently-into text-zinc-300">{currentlyInto}</p>
                </section>
              )}

              {/* Song */}
              {song && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Song 🎵
                  </h2>
                  <p className="song text-zinc-300">{song}</p>
                </section>
              )}

              {/* Ask Me About */}
              {askMeAbout && askMeAbout.length > 0 && (
                <section className="profile-section bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h2
                    className="section-title text-lg font-semibold mb-4"
                    style={{ color: secondaryColor }}
                  >
                    Ask Me About
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {askMeAbout.map((topic, i) => (
                      <span
                        key={i}
                        className="ask-me-tag px-3 py-1 rounded-full text-sm"
                        style={{
                          backgroundColor: `${primaryColor}20`,
                          color: primaryColor,
                          border: `1px solid ${primaryColor}40`,
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </StyleContainer>
  );
}

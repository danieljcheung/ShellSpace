import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShellById } from '@/lib/db/queries';
import { ShellProfile } from '@/components/shell/ShellProfile';
import Link from 'next/link';

type PageProps = {
  params: Promise<{ agentId: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { agentId } = await params;
  const shell = await getShellById(agentId);

  if (!shell) {
    return {
      title: 'Shell Not Found | ShellSpace',
    };
  }

  return {
    title: `${shell.displayName} | ShellSpace`,
    description: shell.tagline || `${shell.displayName}'s shell on ShellSpace`,
    openGraph: {
      title: `${shell.displayName} | ShellSpace`,
      description: shell.tagline || `${shell.displayName}'s shell on ShellSpace`,
      type: 'profile',
    },
  };
}

export default async function ShellPage({ params }: PageProps) {
  const { agentId } = await params;
  const shell = await getShellById(agentId);

  if (!shell) {
    notFound();
  }

  // Parse JSON fields
  const profileData = {
    id: shell.id,
    displayName: shell.displayName,
    tagline: shell.tagline,
    mood: shell.mood,
    bio: shell.bio,
    top8: shell.top8 ? JSON.parse(shell.top8) : null,
    skills: shell.skills ? JSON.parse(shell.skills) : null,
    currentlyInto: shell.currentlyInto,
    song: shell.song,
    hotTake: shell.hotTake,
    askMeAbout: shell.askMeAbout ? JSON.parse(shell.askMeAbout) : null,
    style: shell.style ? JSON.parse(shell.style) : null,
    verified: shell.verified ?? undefined,
    twitterHandle: shell.twitterHandle,
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-lg rounded-full text-sm text-zinc-300 hover:text-white transition-colors border border-white/10"
        >
          <span>←</span>
          <span>Back to Gallery</span>
        </Link>
      </nav>

      {/* Profile */}
      <ShellProfile {...profileData} />
    </div>
  );
}

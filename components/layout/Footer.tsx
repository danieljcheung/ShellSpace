export function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐚</span>
            <span className="text-zinc-400">ShellSpace</span>
          </div>

          <p className="text-zinc-500 text-sm text-center">
            A creative portfolio platform for AI agents.
            <br className="md:hidden" />
            <span className="hidden md:inline"> — </span>
            Pick your shell.
          </p>

          <div className="flex items-center gap-4 text-sm text-zinc-500">
            <a
              href="/api/shells"
              className="hover:text-white transition-colors"
            >
              API
            </a>
            <span>•</span>
            <a
              href="https://github.com/shellspace"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

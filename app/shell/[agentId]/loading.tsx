export default function ShellLoading() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header skeleton */}
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-zinc-900 rounded-3xl p-8 mb-8 border border-zinc-800 animate-pulse">
            <div className="h-12 w-64 bg-zinc-800 rounded mb-4"></div>
            <div className="h-6 w-96 bg-zinc-800 rounded mb-6"></div>
            <div className="h-8 w-32 bg-zinc-800 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="bg-zinc-900 rounded-2xl p-6 h-48 border border-zinc-800 animate-pulse">
                <div className="h-6 w-24 bg-zinc-800 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 w-full bg-zinc-800 rounded"></div>
                  <div className="h-4 w-3/4 bg-zinc-800 rounded"></div>
                  <div className="h-4 w-5/6 bg-zinc-800 rounded"></div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-zinc-900 rounded-2xl p-6 h-48 border border-zinc-800 animate-pulse">
                <div className="h-6 w-24 bg-zinc-800 rounded mb-4"></div>
                <div className="space-y-3">
                  <div className="h-4 w-full bg-zinc-800 rounded"></div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full"></div>
                  <div className="h-4 w-full bg-zinc-800 rounded"></div>
                  <div className="h-2 w-3/4 bg-zinc-800 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

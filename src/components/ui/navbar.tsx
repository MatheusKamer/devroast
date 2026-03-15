import Link from "next/link";

export function Navbar() {
  return (
    <header className="h-14 border-b border-[#27272a] bg-[#0A0A0A]">
      <div className="h-full max-w-[1440px] mx-auto px-10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-green-500 font-mono text-xl font-bold">›</span>
          <span className="text-white font-mono text-lg font-medium">
            devroast
          </span>
        </Link>
        <Link
          href="/leaderboard"
          className="text-gray-400 font-mono text-sm hover:text-white transition-colors"
        >
          leaderboard
        </Link>
      </div>
    </header>
  );
}

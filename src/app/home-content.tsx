"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

const STATIC_LEADERBOARD = [
  {
    rank: 1,
    score: 1.2,
    code: 'eval(prompt("enter code"))',
    code2: "document.write(response)",
    code3: "// trust the user lol",
    lang: "javascript",
  },
  {
    rank: 2,
    score: 1.8,
    code: "if (x == true) { return true; }",
    code2: "else if (x == false) { return false; }",
    code3: "else { return !false; }",
    lang: "typescript",
  },
  {
    rank: 3,
    score: 2.1,
    code: "SELECT * FROM users WHERE 1=1",
    code2: "-- TODO: add authentication",
    lang: "sql",
  },
];

export function HomeContent() {
  const [roastMode, setRoastMode] = useState(true);

  return (
    <main className="py-20">
      <div className="flex flex-col gap-8">
        {/* Hero Title */}
        <div className="flex flex-col gap-3">
          <h1 className="font-mono text-4xl font-bold">
            <span className="text-green-500">$ </span>
            <span className="text-white">paste your code. get roasted.</span>
          </h1>
          <p className="text-gray-400 font-mono text-sm">
            {"//"} drop your code below and we&apos;ll rate it — brutally honest
            or full roast mode
          </p>
        </div>

        {/* Code Input */}
        <div className="border border-[#27272a] rounded-md overflow-hidden">
          {/* Window Header */}
          <div className="h-10 px-4 border-b border-[#27272a] flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          {/* Code Area */}
          <div className="flex bg-[#0A0A0A] min-h-[360px]">
            {/* Line Numbers */}
            <div className="w-12 bg-[#18181b] border-r border-[#27272a] py-4 px-3 flex flex-col gap-2 font-mono text-xs text-gray-500">
              {Array.from({ length: 16 }, (_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: Line numbers are stable
                <span key={`line-${i}`}>{i + 1}</span>
              ))}
            </div>
            {/* Code Input */}
            <textarea
              className="flex-1 bg-[#0A0A0A] text-white font-mono text-sm p-4 resize-none focus:outline-none placeholder:text-gray-600"
              placeholder="// paste your code here..."
              rows={16}
            />
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Toggle
              checked={roastMode}
              onCheckedChange={setRoastMode}
              label="roast mode"
            />
            <span className="text-gray-500 font-mono text-xs">
              {"//"} maximum sarcasm enabled
            </span>
          </div>
          <Button>$ roast_my_code</Button>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-center gap-6 text-gray-500 font-mono text-xs">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </div>

        {/* Leaderboard Preview */}
        <div className="flex flex-col gap-6 pt-8">
          {/* Title Row */}
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-sm font-bold">
              <span className="text-green-500">{"// "}</span>
              <span className="text-white">shame_leaderboard</span>
            </h2>
            <Link
              href="/leaderboard"
              className="text-gray-400 font-mono text-xs hover:text-white transition-colors px-3 py-1.5 border border-[#27272a]"
            >
              $ view_all &gt;&gt;
            </Link>
          </div>

          <p className="text-gray-500 font-mono text-xs">
            {"//"} the worst code on the internet, ranked by shame
          </p>

          {/* Table */}
          <div className="border border-[#27272a] rounded-md overflow-hidden">
            {/* Header */}
            <div className="flex items-center h-10 bg-[#18181b] border-b border-[#27272a] px-5">
              <span className="w-[50px] text-gray-500 font-mono text-xs font-medium">
                #
              </span>
              <span className="w-[70px] text-gray-500 font-mono text-xs font-medium">
                score
              </span>
              <span className="flex-1 text-gray-500 font-mono text-xs font-medium">
                code
              </span>
              <span className="w-[100px] text-gray-500 font-mono text-xs font-medium">
                lang
              </span>
            </div>
            {/* Rows */}
            {STATIC_LEADERBOARD.map((item) => (
              <div
                key={item.rank}
                className="flex items-center px-5 py-4 border-b border-[#27272a] last:border-b-0"
              >
                <span className="w-[50px] font-mono text-xs text-gray-400">
                  {item.rank}
                </span>
                <span className="w-[70px] font-mono text-xs font-bold text-red-500">
                  {item.score}
                </span>
                <div className="flex-1 flex flex-col gap-0.5">
                  <span className="font-mono text-xs text-gray-300">
                    {item.code}
                  </span>
                  <span className="font-mono text-xs text-gray-300">
                    {item.code2}
                  </span>
                  {item.code3 && (
                    <span className="font-mono text-xs text-gray-500">
                      {item.code3}
                    </span>
                  )}
                </div>
                <span className="w-[100px] font-mono text-xs text-gray-400">
                  {item.lang}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center text-gray-500 font-mono text-xs py-4">
            showing top 3 of 2,847 · view full leaderboard &gt;&gt;
          </p>
        </div>
      </div>
    </main>
  );
}

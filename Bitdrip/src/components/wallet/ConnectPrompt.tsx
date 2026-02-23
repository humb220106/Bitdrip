"use client";

import Link from "next/link";

export function ConnectPrompt({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
      <div className="text-5xl">🔐</div>
      <h2 className="text-2xl font-bold">Wallet not connected</h2>
      <p className="text-gray-400">{message}</p>
      <Link
        href="/connect"
        className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
      >
        Connect Wallet
      </Link>
    </div>
  );
}

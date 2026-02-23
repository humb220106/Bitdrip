"use client";

import Link from "next/link";
import { useAccount } from "@starknet-react/core";
import { useVault } from "@/hooks/useVault";
import { ConnectPrompt } from "@/components/wallet/ConnectPrompt";
import { VaultOverview } from "@/components/vault/VaultOverview";
import { NextDripCard } from "@/components/vault/NextDripCard";
import { DripProgress } from "@/components/vault/DripProgress";
import { VaultActions } from "@/components/vault/VaultActions";
import { DripHistoryTable } from "@/components/vault/DripHistoryTable";

export default function DashboardPage() {
  const { isConnected } = useAccount();
  const { vault, hasVault, vaultLoading, nextDripTime, canDrip } = useVault();

  if (!isConnected) {
    return <ConnectPrompt message="Connect your wallet to view your vault." />;
  }

  if (vaultLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-gray-400 animate-pulse">Loading vault...</div>
      </div>
    );
  }

  if (!hasVault) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
        <div className="text-6xl">🪙</div>
        <h2 className="text-2xl font-bold">No vault yet</h2>
        <p className="text-gray-400">
          Set up your first drip plan to start stacking BTC.
        </p>
        <Link
          href="/setup"
          className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
        >
          Create Vault
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Your Vault</h1>
        {vault?.isPaused && (
          <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm">
            Paused
          </span>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <VaultOverview vault={vault} />
        <NextDripCard nextDripTime={nextDripTime} canDrip={canDrip} />
        <DripProgress vault={vault} />
      </div>

      {/* Actions */}
      <VaultActions vault={vault} />

      {/* History */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Execution History</h2>
        <DripHistoryTable />
      </div>
    </div>
  );
}

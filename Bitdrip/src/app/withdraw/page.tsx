"use client";

import { useState } from "react";
import { useAccount } from "@starknet-react/core";
import { useVault } from "@/hooks/useVault";
import { ConnectPrompt } from "@/components/wallet/ConnectPrompt";
import { SUPPORTED_TOKENS } from "@/lib/contracts";
import { formatTokenAmount } from "@/utils";

export default function WithdrawPage() {
  const { isConnected } = useAccount();
  const { vault, hasVault, withdrawFunds } = useVault();
  const [amount, setAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isConnected)
    return <ConnectPrompt message="Connect your wallet to withdraw." />;

  const token =
    SUPPORTED_TOKENS.find(
      (t) =>
        t.address.toLowerCase() === vault?.depositToken?.toLowerCase()
    ) ?? SUPPORTED_TOKENS[0];

  const vaultBalance = vault?.totalDeposited
    ? formatTokenAmount(vault.totalDeposited, token.decimals, 2)
    : "0.00";

  async function handleWithdraw() {
    if (!amount || parseFloat(amount) <= 0) return;
    setIsSubmitting(true);
    await withdrawFunds(amount, token.decimals);
    setAmount("");
    setIsSubmitting(false);
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Withdraw</h1>
      <p className="text-gray-400 mb-8">
        Withdraw remaining funds from your vault at any time.
      </p>

      {!hasVault ? (
        <div className="text-center py-12 text-gray-400">
          No active vault to withdraw from.
        </div>
      ) : (
        <div className="space-y-5 p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="text-sm text-gray-400 mb-1">Available in vault</div>
            <div className="text-2xl font-bold">
              {vaultBalance}{" "}
              <span className="text-orange-400">{token.symbol}</span>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400 block mb-2">
              Withdraw Amount
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 pr-20"
              />
              <button
                onClick={() => setAmount(vaultBalance)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-orange-400 font-semibold hover:text-orange-300"
              >
                MAX
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/20 text-yellow-400 text-xs">
            ⚠️ Withdrawing will reduce your remaining drip balance. Your vault
            plan will stay active until funds run out.
          </div>

          <button
            onClick={handleWithdraw}
            disabled={isSubmitting || !amount || !hasVault}
            className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold transition-colors"
          >
            {isSubmitting ? "Withdrawing..." : "Withdraw"}
          </button>
        </div>
      )}
    </div>
  );
}

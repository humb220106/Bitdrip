"use client";

import { useAccount, useConnect, useDisconnect } from "@starknet-react/core";
import { shortenAddress } from "@/utils";

export function ConnectWalletButton() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnect()}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-medium transition-colors border border-white/10"
      >
        <span className="w-2 h-2 rounded-full bg-green-400" />
        {shortenAddress(address)}
      </button>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-sm font-semibold text-white transition-colors"
    >
      Connect Wallet
    </button>
  );
}

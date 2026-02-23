import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4 text-center">
      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
        Starknet Native · Non-Custodial · Automated
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
        Stack Bitcoin
        <br />
        <span className="text-orange-500">on autopilot.</span>
      </h1>

      <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
        Bitdrip is a programmable BTC vault on Starknet. Deposit funds, set your
        schedule, and let the smart contract do the rest — no middlemen, no
        compromises.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 mb-20">
        <Link
          href="/setup"
          className="px-8 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-colors"
        >
          Start Stacking
        </Link>
        <Link
          href="/dashboard"
          className="px-8 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold border border-white/10 transition-colors"
        >
          View Dashboard
        </Link>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full text-left">
        {[
          {
            icon: "⛓️",
            title: "Fully On-Chain",
            body: "Every drip is executed by a Cairo smart contract. No backend controls your funds.",
          },
          {
            icon: "⚡",
            title: "Low Fees",
            body: "Starknet's L2 scalability keeps gas costs minimal on every recurring purchase.",
          },
          {
            icon: "🔐",
            title: "Non-Custodial",
            body: "Your vault, your keys. Pause or withdraw anytime with full ownership.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
          >
            <div className="text-2xl mb-3">{f.icon}</div>
            <div className="font-semibold mb-1">{f.title}</div>
            <div className="text-sm text-gray-400 leading-relaxed">{f.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

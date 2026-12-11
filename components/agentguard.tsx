import Link from "next/link";

export function AgentGuardMark() {
  return (
    <svg viewBox="0 0 320 128" width="320" height="128" className="max-w-full" aria-hidden="true" fill="none" stroke="#3B82F6">
      {[0, 1].map(side => (
        <g key={side} transform={side ? "translate(320 0) scale(-1 1)" : undefined}>
          {[-2,-1,0,1,2].map(n => (
            <g key={n}>
              <path d={`M8 ${64+n*24}h54l24 ${-n*5}h26`} opacity={1-Math.abs(n)*0.3} />
              <circle cx={62} cy={64+n*24} r="3" fill="black" />
            </g>
          ))}
        </g>
      ))}
      {Array.from({length: 9}, (_, i) => (
        <path key={i} transform={`translate(160 64) scale(${1-i*0.064})`} opacity={0.32+i*0.085}
          d="M0 -60 Q22 -44 51 -42 C51 9 46 36 0 60 C-46 36 -51 9 -51 -42 Q-22 -44 0 -60Z" />
      ))}
      <path d="m149 62 8 8 15-17" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AgentGuardSpotlight() {
  return (
    <section className="dark-grid bg-black text-white">
      <div className="site flex flex-wrap items-center justify-between gap-8 py-16">
        <div className="max-w-xl">
          <p className="kicker text-accent">Product / AI agent governance</p>
          <h2 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">NSM AgentGuard</h2>
          <p className="mt-4 text-white/75">Try four decisions an AI agent might face, from refunding an order to sharing a résumé. See when it can proceed and when a person needs to step in.</p>
        </div>
        <div className="hidden xl:block"><AgentGuardMark /></div>
        <Link className="pill" href="/products/agentguard">Try AgentGuard →</Link>
      </div>
    </section>
  );
}

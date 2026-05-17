export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Payment Infrastructure
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Never Lose a Sale to Payment Processor Downtime
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Automatically monitors Stripe, PayPal, and Square health — and instantly routes transactions to a healthy processor when one fails.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $99/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ["99.99%", "Uptime SLA"],
            ["<2s", "Failover Time"],
            ["3+", "Processors Supported"]
          ].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] rounded-xl p-4 border border-[#30363d]">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center shadow-xl">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$99<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep payments flowing</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Real-time health monitoring for Stripe, PayPal & Square",
              "Automatic failover in under 2 seconds",
              "Webhook endpoints for seamless integration",
              "Live dashboard with processor status",
              "Email & Slack alerts on processor failure",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the automatic failover work?",
              a: "Our service continuously pings your configured payment processors. When a failure is detected, transactions are instantly rerouted to the next healthy processor — all within 2 seconds, with no code changes required on your end."
            },
            {
              q: "Which payment processors are supported?",
              a: "We currently support Stripe, PayPal, and Square out of the box. You can configure priority order and enable or disable processors from the dashboard at any time."
            },
            {
              q: "Do I need to change my existing checkout code?",
              a: "No. You point your checkout to our webhook endpoint, and we handle routing to the right processor transparently. Integration takes minutes, not days."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
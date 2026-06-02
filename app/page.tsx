export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Startups &amp; Investors
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Build investor-ready metric<br />
          <span className="text-[#58a6ff]">dashboards in minutes</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Drag-and-drop KPI dashboards with investor-approved templates and automatic data source connections. Stop wasting hours in spreadsheets.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Building Free &rarr;
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ['MRR', 'Monthly Recurring Revenue'],
            ['CAC', 'Customer Acquisition Cost'],
            ['LTV', 'Lifetime Value'],
          ].map(([kpi, label]) => (
            <div key={kpi} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-[#58a6ff] text-2xl font-bold">{kpi}</div>
              <div className="text-[#8b949e] text-xs mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to impress investors</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited dashboards',
              'Pre-built investor templates',
              'Drag-and-drop KPI widgets',
              'API data source integrations',
              'Export to PDF & slides',
              'Priority support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started — $39/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              'What data sources can I connect?',
              'Connect Stripe, Google Analytics, HubSpot, Mixpanel, and more via our pre-built API integrations. Custom CSV uploads are also supported.'
            ],
            [
              'Are the templates really investor-approved?',
              'Yes. Our templates are modeled after the KPI frameworks used by top-tier VCs including YC, a16z, and Sequoia portfolio reporting standards.'
            ],
            [
              'Can I cancel anytime?',
              'Absolutely. No contracts, no lock-in. Cancel your subscription at any time from your account settings with one click.'
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-white font-semibold mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Startup Metric Dashboard Builder. All rights reserved.
      </footer>
    </main>
  )
}

export default function Comparison() {
  const rows = [
    { k: "Delivery", a: "Instant email", b: "Manual/Delayed" },
    { k: "Coverage", a: "Worldwide", b: "Limited" },
    { k: "Support", a: "24/7 priority", b: "Business hours" },
    { k: "Security", a: "Verified codes", b: "Unverified" },
  ];
  return (
    <section id="compare" className="mx-auto max-w-5xl px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">Why our coupons</h2>
      <div className="mt-8 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-black/5 dark:bg-white/5">
            <tr>
              <th className="text-left p-4">Feature</th>
              <th className="text-left p-4">Our service</th>
              <th className="text-left p-4">Others</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.k} className={i % 2 ? "bg-black/2 dark:bg-white/2" : ""}>
                <td className="p-4 font-medium">{r.k}</td>
                <td className="p-4">{r.a}</td>
                <td className="p-4 opacity-80">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

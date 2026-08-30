const LOCATIONS = [
  {
    country: "South Africa",
    detail:
      "Delivery hubs in Cape Town, Johannesburg, Pretoria and Durban — the largest software talent market in Southern Africa.",
  },
  {
    country: "Zimbabwe",
    detail:
      "A fast-growing engineering community in Harare with strong Java, Python and cloud skills and excellent English.",
  },
  {
    country: "Namibia & Botswana",
    detail:
      "Additional English-speaking talent across Southern Africa for teams that need to scale beyond South Africa.",
  },
];

export default function Locations() {
  return (
    <section
      aria-labelledby="locations-heading"
      className="py-20 px-6 bg-gray-50 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          id="locations-heading"
          className="text-3xl md:text-4xl font-bold mb-4 text-foreground text-center"
        >
          Where our nearshore developers are based
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto text-center">
          We recruit and manage engineering teams across English-speaking Southern Africa,
          all working the same business hours as our clients in the UK, Ireland and Western Europe.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.country}
              className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-gray-700"
            >
              <h3 className="text-xl font-bold text-foreground mb-2">{loc.country}</h3>
              <p className="text-gray-600 dark:text-gray-300">{loc.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

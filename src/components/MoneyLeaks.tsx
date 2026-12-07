import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icons";
import { EXAMPLE_TRIP as T, inr, tripMoney, usualLitres } from "@/lib/exampleTrip";

const normal = tripMoney(usualLitres);
const odd = tripMoney(T.oddLitres);
const extraLitres = T.oddLitres - usualLitres;

interface Leak {
  icon: IconName;
  title: string;
  rows: [string, string][];
  total: [string, string];
  line: string;
}

const LEAKS: Leak[] = [
  {
    icon: "route",
    title: "Trip profit",
    rows: [
      ["Freight", inr(T.freight)],
      ["Diesel", inr(normal.diesel)],
      ["Toll and batta", inr(T.toll + T.batta)],
      ["Loading", inr(T.loading)],
    ],
    total: ["Profit on this trip", inr(normal.profit)],
    line: "See which trips, routes and vehicles really pay.",
  },
  {
    icon: "fuel",
    title: "Diesel",
    rows: [
      ["Usual mileage", `${T.usualKmpl} km/L`],
      ["This fill", `${odd.kmpl.toFixed(1)} km/L`],
      ["Extra diesel", `${extraLitres} L`],
    ],
    total: ["Lost on one trip", inr(extraLitres * T.dieselRate)],
    line: "Odd fills get flagged for the owner, so a leak shows up early.",
  },
  {
    icon: "user",
    title: "Driver accounts",
    rows: [
      ["Advance given", inr(T.advance)],
      ["Batta earned", inr(T.batta)],
    ],
    total: ["Still to settle", inr(T.advance - T.batta)],
    line: "Advances stay on the driver's account until settled, with a printed statement.",
  },
];

/** Money value, not only paper reminders: three places a transport office loses money. */
export function MoneyLeaks() {
  return (
    <section id="money" aria-labelledby="money-title" className="bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-brand">Where money leaks</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="money-title" className="display mt-4 text-[clamp(2.5rem,6vw,5.4rem)]">
                See where the money goes.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              Paper alerts save you fines. The bigger savings sit in trips, diesel and driver accounts.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {LEAKS.map((l, i) => (
            <Reveal as="li" key={l.title} delay={i * 70} className="flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-ink/8 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-ink text-lime">
                  <Icon name={l.icon} />
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight">{l.title}</h3>
              </div>
              <dl className="mt-6 grid gap-2.5 font-mono text-[0.8125rem]">
                {l.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-dashed border-ink/15 pb-2.5">
                    <dt className="text-ink/65">{k}</dt>
                    <dd className="font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
                <div className="mt-1 flex items-baseline justify-between gap-4 rounded-xl bg-[#e9f7ef] px-3 py-2.5 text-[#05603a]">
                  <dt className="font-semibold">{l.total[0]}</dt>
                  <dd className="display text-xl tabular-nums">{l.total[1]}</dd>
                </div>
              </dl>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink/75">{l.line}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-ink/65">
          <p>
            Example numbers for {T.plate}, {T.route}, {T.km} km, diesel at {inr(T.dieselRate)} a litre. Fleet OPS shows your own.
          </p>
          <a
            href="/demo.html#demo-profit"
            data-umami-event="demo_open"
            data-umami-event-source="money"
            className="inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 hover:text-brand"
          >
            Try it in the demo <Icon name="arrow-up-right" size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { DemoFrame, DemoHead } from "@/components/ui/DemoFrame";
import { Icon } from "@/components/ui/Icons";
import { EXAMPLE_TRIP as T, inr, tripMoney, usualLitres } from "@/lib/exampleTrip";
import { cn } from "@/utils/cn";

type Role = "owner" | "incharge";

const MIN_L = 70;
const MAX_L = 125;

export function DemoProfit() {
  const [litres, setLitres] = useState<number>(usualLitres);
  const [role, setRole] = useState<Role>("owner");
  const [msg, setMsg] = useState("");
  const changed = useRef(false);

  const m = tripMoney(litres);
  const owner = role === "owner";

  const onLitres = (value: number) => {
    setLitres(value);
    if (!changed.current) {
      changed.current = true;
      track("demo_profit_change");
    }
    const next = tripMoney(value);
    setMsg(
      `${value} litres, ${next.kmpl.toFixed(1)} km per litre.` +
        (next.odd ? " Odd fill, flagged for the owner." : " Mileage looks normal.") +
        (owner ? ` Trip profit ${inr(next.profit)}.` : "")
    );
  };

  const onRole = (r: Role) => {
    setRole(r);
    track("demo_profit_role", { role: r });
    setMsg(r === "owner" ? "Signed in as Owner. Profit is shown." : "Signed in as Transport in-charge. Profit is hidden.");
  };

  const reset = () => {
    setLitres(usualLitres);
    setRole("owner");
    setMsg("Demo reset. Diesel back to the usual fill.");
  };

  const rows: [string, string][] = [
    ["Freight", inr(T.freight)],
    [`Diesel · ${litres} L × ${inr(T.dieselRate)}`, `− ${inr(m.diesel)}`],
    ["Toll", `− ${inr(T.toll)}`],
    ["Batta", `− ${inr(T.batta)}`],
    ["Loading", `− ${inr(T.loading)}`],
  ];

  return (
    <section id="demo-profit" aria-labelledby="d4-title" className="relative bg-paper pb-24 pt-24 sm:pb-32 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <DemoHead id="d4-title" tag="Try it · Demo 4 of 4" title="Did this trip make money?">
          Change the diesel fill. Fleet OPS works out the mileage, flags odd fills and shows the trip's profit. Switch to
          the in-charge and the profit disappears.
        </DemoHead>

        <DemoFrame onReset={reset} announce={msg}>
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-ink/10 bg-paper/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[15px] font-semibold">{T.plate}</p>
                  <p className="mt-0.5 text-xs text-ink/65">
                    {T.ref} · {T.route} · {T.km} km · usually {T.usualKmpl} km/L
                  </p>
                </div>
                <div role="radiogroup" aria-label="Signed in as" className="inline-flex rounded-full bg-ink/8 p-1">
                  {(["owner", "incharge"] as Role[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={role === r}
                      onClick={() => onRole(r)}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200",
                        role === r ? "bg-ink text-paper" : "text-ink/75 hover:text-ink"
                      )}
                    >
                      {r === "owner" ? "Owner" : "In-charge"}
                    </button>
                  ))}
                </div>
              </div>

              <label htmlFor="d4-litres" className="eyebrow mt-6 block text-ink/70">
                Diesel filled for this trip
              </label>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="display text-4xl tabular-nums">{litres} L</p>
                <p className={cn("font-mono text-sm font-semibold tabular-nums", m.odd ? "text-[#a4191a]" : "text-[#05603a]")}>
                  {m.kmpl.toFixed(1)} km/L
                </p>
              </div>
              <input
                id="d4-litres"
                type="range"
                min={MIN_L}
                max={MAX_L}
                step={1}
                value={litres}
                aria-valuetext={`${litres} litres, ${m.kmpl.toFixed(1)} km per litre`}
                onChange={(e) => onLitres(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--color-brand)]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-ink/60">
                <span>{MIN_L} L</span>
                <span>{MAX_L} L</span>
              </div>

              {m.odd ? (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#d92d2d]/40 bg-[#fde4e2] p-3.5 text-sm text-[#a4191a]">
                  <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
                  <p>
                    <strong>Odd fill.</strong> {m.kmpl.toFixed(1)} km/L against the usual {T.usualKmpl}. Flagged for the
                    owner.
                  </p>
                </div>
              ) : (
                <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#e4f6ec] p-3.5 text-sm text-[#05603a]">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0" />
                  <p>
                    <strong>Mileage looks normal.</strong> Try {T.oddLitres} L to see an odd fill.
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white p-4 sm:p-5">
              <p className="eyebrow text-ink/65">Trip money</p>
              <dl className="mt-4 grid gap-2.5 font-mono text-[0.8125rem]">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-dashed border-ink/15 pb-2.5">
                    <dt className="text-ink/65">{k}</dt>
                    <dd className="font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
                {owner ? (
                  <>
                    <div className="flex justify-between gap-4 pb-1">
                      <dt className="text-ink/65">Cost per km</dt>
                      <dd className="font-semibold tabular-nums">{inr(m.costPerKm, 2)}</dd>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-4 rounded-xl bg-[#e9f7ef] px-3 py-3 text-[#05603a]">
                      <dt className="font-semibold">Profit on this trip</dt>
                      <dd className="display text-2xl tabular-nums">{inr(m.profit)}</dd>
                    </div>
                  </>
                ) : (
                  <div className="mt-1 flex items-center gap-3 rounded-xl bg-ink/5 px-3 py-3 text-ink/75">
                    <Icon name="lock" size={16} className="shrink-0" />
                    <p className="font-sans text-sm">Profit and cost per km stay with the owner.</p>
                  </div>
                )}
              </dl>
              <p className="mt-4 text-sm text-ink/65">
                Diesel at an example {inr(T.dieselRate)} a litre. The owner also sees this trip in the Monday report.
              </p>
            </div>
          </div>
        </DemoFrame>
      </div>
    </section>
  );
}

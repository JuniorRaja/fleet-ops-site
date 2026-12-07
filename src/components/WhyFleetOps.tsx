import { Reveal } from "@/components/ui/Reveal";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icons";

const REASONS: { icon: IconName; title: ReactNode; body: string }[] = [
  {
    icon: "lock",
    title: "An expired paper stops the trip.",
    body: "Expired fitness, insurance or permit? The trip stops until the owner approves it, with a reason and a day limit. You choose which papers stop a trip.",
  },
  {
    icon: "key",
    title: "Your in-charge never sees profit.",
    body: "Your team runs the trips. Profit and cost per km stay with the owner. Every money change is logged with who and why.",
  },
  {
    icon: "file",
    title: (
      <>
        Tally, VAHAN and <span className="whitespace-nowrap">e-challan</span> built in.
      </>
    ),
    body: "Export to Tally. Fill vehicle details from VAHAN with an RC check. Check e-challans without leaving Fleet OPS.",
  },
  {
    icon: "truck",
    title: "No GPS box to fit.",
    body: "Nothing goes in your vehicles. Open it in your phone browser. We load your vehicles from your Excel sheet.",
  },
];

/** What sets Fleet OPS apart, said plainly. */
export function WhyFleetOps() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-dark bg-ink px-5 py-24 text-paper sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow text-lime">Why Fleet OPS</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="why-title" className="display mt-4 max-w-[18ch] text-[clamp(2.5rem,6vw,5.4rem)]">
            Built to stop mistakes, not just remind you.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[24px] bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal as="li" key={r.icon} delay={i * 70} className="flex flex-col bg-ink p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-lime text-ink">
                  <Icon name={r.icon} />
                </span>
                <span className="eyebrow text-paper/60">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-[1.5rem] font-bold leading-tight tracking-tight">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-paper/75">{r.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

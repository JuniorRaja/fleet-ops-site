/** One example trip, shared by the money section and demo 4, so their numbers agree. */
export const EXAMPLE_TRIP = {
  ref: "Trip 042",
  plate: "TN 00 AB 1201",
  route: "Chennai → Bengaluru",
  km: 342,
  /** This lorry's usual mileage, km per litre. */
  usualKmpl: 4.2,
  /** Example diesel price, ₹ per litre. */
  dieselRate: 92,
  freight: 24000,
  toll: 1460,
  batta: 1200,
  loading: 600,
  advance: 3500,
  /** Litres in the example odd fill. */
  oddLitres: 110,
} as const;

/** A fill is odd when mileage drops more than 15% below the usual. */
export const ODD_FILL_SHARE = 0.85;

/** One formatter per decimal count: toLocaleString builds a new one on every call, which is slow on phones. */
const formats = new Map<number, Intl.NumberFormat>();
export const inr = (n: number, digits = 0) => {
  let f = formats.get(digits);
  if (!f) {
    f = new Intl.NumberFormat("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
    formats.set(digits, f);
  }
  return "₹" + f.format(n);
};

export function tripMoney(litres: number) {
  const t = EXAMPLE_TRIP;
  const diesel = Math.round(litres * t.dieselRate);
  const cost = diesel + t.toll + t.batta + t.loading;
  const kmpl = litres > 0 ? t.km / litres : 0;
  return {
    diesel,
    cost,
    profit: t.freight - cost,
    costPerKm: cost / t.km,
    kmpl,
    odd: kmpl > 0 && kmpl < t.usualKmpl * ODD_FILL_SHARE,
  };
}

/** Litres the trip should take at the usual mileage. */
export const usualLitres = Math.round(EXAMPLE_TRIP.km / EXAMPLE_TRIP.usualKmpl);

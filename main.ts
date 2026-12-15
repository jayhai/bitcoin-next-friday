// Bitcoin Next Friday: One Number, One Reason
// A single dated price call for Friday 2026-12-18, printed deterministically.
//
// The reasoning, in one breath: spot ETF selling has accelerated for three
// straight sessions (about $41M, then $197M, then $289M on Monday) while
// price lost the $46,000 shelf and leveraged longs keep getting flushed.
// Into that tape, Friday morning brings a Bank of Japan hike to 1.5% with
// guidance risk toward 1.75% by March. A market whose marginal buyer is
// leaving through the ETF door does not bottom into a tightening catalyst,
// so the call sits below Tuesday's roughly $45,400 print and below the
// $43,675 intraday low that already failed to attract a bid.

type PriceCall = {
  asset: string;
  targetDate: string;
  priceUsd: number;
  reason: string;
};

const call: PriceCall = {
  asset: "BTC",
  targetDate: "2026-12-18",
  priceUsd: 42900,
  reason:
    "U.S. spot ETF selling accelerated for a third straight session to " +
    "$289M on Monday just as Bitcoin lost $46,000, and with the Bank of " +
    "Japan lifting rates to 1.5% on Friday morning there is no marginal " +
    "buyer left to catch a falling, liquidation-prone market",
};

function formatUsd(value: number): string {
  const digits = String(Math.round(value));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + grouped;
}

function oneLine(c: PriceCall): string {
  return formatUsd(c.priceUsd) + " on Friday: " + c.reason + ".";
}

function dossier(c: PriceCall): string {
  const lines: string[] = [];
  lines.push("asset: " + c.asset);
  lines.push("target_date: " + c.targetDate);
  lines.push("price_usd: " + c.priceUsd);
  lines.push("line: " + oneLine(c));
  return lines.join("\n");
}

function sanityCheck(c: PriceCall): void {
  if (!Number.isFinite(c.priceUsd) || c.priceUsd <= 0) {
    throw new Error("price call must be a positive exact number");
  }
  if (c.reason.trim().length < 40) {
    throw new Error("the one reason must be concrete, not a slogan");
  }
}

sanityCheck(call);
const mode = process.argv[2] ?? "line";
if (mode === "dossier") {
  console.log(dossier(call));
} else {
  console.log(oneLine(call));
}

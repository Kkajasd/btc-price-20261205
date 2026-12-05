// Bitcoin Price Tomorrow: One Number, One Reason
// u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07
// (the day after the entry deadline, 2026-12-06 16:05 UTC).
//
// Market context at build time (2026-12-05 ~16:20 UTC):
// BTC crashed from a $51,415 open to an intraday low near $41,541 —
// its lowest since January 2024 — with ~$3.7B of leveraged longs
// liquidated in 24h and the Fear & Greed index at 9 (extreme fear).
// A flush of that size exhausts forced sellers: the capitulation low
// is where dip buyers step back in, so the call is a relief bounce
// back toward the prior session's close, not a continuation of the
// vertical drop. $44,000 sits between the current ~$42,000 and the
// $45,500 December 4 close: a +4.6% bounce, plausible in ~32 hours.
//
// The sandbox has no network, so the call is fixed at build time.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes at $44,000: the capitulation flush wiped out leveraged longs and exhausted forced sellers, so dip buyers step back in and lift price toward the prior session's close.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-280
// characters, not only whitespace, holding exactly one Bitcoin price
// and one sentence of reasoning. Fail loudly rather than emit a
// text the gate would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} outside 1-280 characters`);
}
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`expected exactly one price, found ${prices.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

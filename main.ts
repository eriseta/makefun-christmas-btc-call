import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Christmas Day Bitcoin Call: a short BTC analysis ending in one price call.
// The entry text is written in two parts and joined, then saved to entry.txt.
const part1 =
  "Bitcoin trades near $47,650 on 8 December 2026, up 2.4% in 24 hours, and the road into Christmas is set by flows, not sentiment. Spot ETFs keep absorbing supply: steady daily inflows meet post-halving issuance of only 450 new BTC a day, while exchange balances keep sliding, so sellers are scarce. Funding rates are positive but not extreme, leaving room for a squeeze higher instead of a flush. ";
const part2 =
  "The risk is thin holiday liquidity: one macro shock or a week of ETF outflows would cut the price fast. Call: BTC closes Christmas Day 2026 at $53,500, range $49,000-$58,000, confidence 60%. This is wrong if daily ETF flows stay negative for a full week or BTC loses $44,000.";

const entry = part1 + part2;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);

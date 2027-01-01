import { blogsPart1 } from "./blogs-part1";
import { blogsPart2 } from "./blogs-part2";
import { blogsPart3 } from "./blogs-part3";
import { coursesAndBooks } from "./courses-and-books";
import { papersPart1 } from "./papers-part1";
import { papersPart2 } from "./papers-part2";
import type { CanonicalResourceSeed } from "./types";

export const canonicalResourceSeeds: CanonicalResourceSeed[] = [
  ...papersPart1,
  ...papersPart2,
  ...blogsPart1,
  ...blogsPart2,
  ...blogsPart3,
  ...coursesAndBooks,
];

export const canonicalResourcesByNodeId = new Map<string, CanonicalResourceSeed[]>();

for (const seed of canonicalResourceSeeds) {
  for (const nodeId of seed.nodeIds) {
    const existing = canonicalResourcesByNodeId.get(nodeId) ?? [];
    existing.push(seed);
    canonicalResourcesByNodeId.set(nodeId, existing);
  }
}

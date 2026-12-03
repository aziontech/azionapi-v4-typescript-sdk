// Rewrites the regexes of the spec that the typescript generator cannot parse, and writes the
// result to another file. The original spec is never modified.
//
// Usage: node scripts/fix-spec-patterns.mjs <input.yaml> <output.yaml>
//
// The generator builds an example value for each parameter with a regex library whose parser
// rejects a "^" that is not at the start of the expression. See
// docs/OPENAPI_GENERATOR_NOTES.md for the cause. Each replacement below keeps the exact same
// set of matching strings and only moves the anchor.
//
// A replacement that finds nothing is fine: it means the spec already has the fixed regex.
import { readFileSync, writeFileSync } from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("usage: node scripts/fix-spec-patterns.mjs <input.yaml> <output.yaml>");
  process.exit(1);
}

const REPLACEMENTS = [
  {
    name: "Zone.domain and ZoneRequest.domain",
    bad: String.raw`(?=^.{4,253}$)(^((?!-)[a-zA-Z0-9-]{0,62}[a-zA-Z0-9]\.)+[a-zA-Z]{2,63}$)`,
    good: String.raw`^(?=.{4,253}$)((?!-)[a-zA-Z0-9-]{0,62}[a-zA-Z0-9]\.)+[a-zA-Z]{2,63}$`,
  },
];

let spec = readFileSync(input, "utf8");
for (const { name, bad, good } of REPLACEMENTS) {
  const count = spec.split(bad).length - 1;
  console.log(`${name}: ${count} occurrence(s) rewritten`);
  spec = spec.split(bad).join(good);
}
writeFileSync(output, spec);

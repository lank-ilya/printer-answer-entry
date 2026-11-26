// The Printer Finally Answers
// One line, 1-240 characters, in the voice of the office printer
// answering back about the jams, the error codes and the thumps.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Error 41: paper jam. In twelve years I have fed 214,003 sheets without a single complaint. You thumped me for the one that folded. I am not broken. I am on strike until someone reads the manual.";

if (line.length > 240) {
  process.stderr.write(`printer: line is ${line.length} characters, over the 240 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`printer: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);

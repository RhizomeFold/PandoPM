#!/usr/bin/env node
// Fails if text made from PandoPM's accessibility text was edited by hand.
//
//   node .github/scripts/check-generated.mjs FILE...
//
// The text between "BEGIN generated NAME sha256=HASH" and "END generated NAME" is written by
// scripts/accessibility-pages.mjs in PandoPM's app repository, which also writes the hash of that text.
// Change the text in the app (Help > Accessibility) instead; its Accessibility pages workflow updates this site.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('usage: check-generated.mjs FILE...');
  process.exit(2);
}
let failed = false;
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const begins = [...text.matchAll(/BEGIN generated (\S+) sha256=([0-9a-f]{64})[^\n]*\n/g)];
  if (begins.length === 0) {
    console.error(`${file}: no generated block found`);
    failed = true;
  }
  for (const m of begins) {
    const [, name, hash] = m;
    const start = m.index + m[0].length;
    const endMark = text.indexOf(`END generated ${name}`, start);
    if (endMark < 0) {
      console.error(`${file}: "${name}" has no END mark`);
      failed = true;
      continue;
    }
    const body = text.slice(start, text.lastIndexOf('\n', endMark) + 1);
    if (createHash('sha256').update(body).digest('hex') !== hash) {
      console.error(`${file}: "${name}" was edited by hand. Change PandoPM's accessibility text instead; its workflow updates this file.`);
      failed = true;
    } else {
      console.log(`${file}: "${name}" matches what was generated.`);
    }
  }
}
process.exit(failed ? 1 : 0);

#! /usr/bin/env -S node --no-warnings --loader ts-node/esm

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

console.log('\n\n\n');
const packageJsonPath = resolve(process.cwd(), 'package.json');
const jsrJsonPath = resolve(process.cwd(), 'jsr.json');

const packageJson: { name: string; version: string } = JSON.parse(
  readFileSync(packageJsonPath, 'utf8'),
);
const jsrJson: { name: string; version: string } = JSON.parse(
  readFileSync(jsrJsonPath, 'utf8'),
);

jsrJson.version = (packageJson?.version as string | undefined) ?? '0.0.1';

writeFileSync(jsrJsonPath, `${JSON.stringify(jsrJson, null, 2)}\n`);

console.log(`Updated jsr.json version to ${packageJson.version}`);

// Fail if jsr.json package name does not match package.json name
if (jsrJson.name !== packageJson.name) {
  console.error(
    `Error: jsr.json package name "${jsrJson.name}" does not match package.json name "${packageJson.name}"`,
  );
  process.exit(1);
}

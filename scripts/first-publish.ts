#! /usr/bin/env node --experimental-strip-types
/**
 * In order to be able to publish automatically with CI/CD without a token using
 * npm Trusted Publishing via OIDC (no token needed), we need to do an initial
 * publish just once locally.
 * ```bash
 * npm config set registry https://registry.npmjs.org/
 * npm login
 * npm publish --access public
 * ```
 */

import { $ } from 'zx';

await $`npm config set registry https://registry.npmjs.org/`;
await $`npm login`;
await $`npm publish --access public`;

// Now do the initial publish for jsr.io
await $`npx jsr publish`;

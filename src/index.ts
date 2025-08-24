/**
 * This is the entry point of your library.
 * @module
 */

import { getUserName } from './user-name.ts';

/**
 * Returns a "Hello, world!" message.
 * @returns {string} A greeting message.
 * @example
 * ```typescript
 * import { hello } from 'your-package-name';
 *
 * console.log(hello()); // 'Hello, world!'
 * ```
 */
export const hello = (): string => `Hello, ${getUserName()}!`;

import { fileURLToPath } from 'node:url';
import { packageTheme } from './theme-tools.mjs';
console.log('Created ' + packageTheme(fileURLToPath(new URL('../', import.meta.url))).output);

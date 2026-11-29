import { fileURLToPath } from 'node:url';
import { reportTheme } from './theme-tools.mjs';
if (!reportTheme(fileURLToPath(new URL('../', import.meta.url)))) process.exitCode = 1;

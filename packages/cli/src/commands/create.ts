import { spawnSync } from 'child_process';
import path from 'path';
import chalk from 'chalk';
import ora from 'ora';
import prompts from 'prompts';
import { AccentColor, BaseColor, Radius, ThemeConfig } from '../utils/theme';
import { installComponent } from '../utils/component-installer';
import { buildGhostcnConfig, initializeThemeProject } from '../utils/theme-project';
import {
  ColorScheme,
  PackageManager,
  DIRECTORY_COMPONENTS,
  REQUIRED_STARTER_COMPONENTS,
  sanitizeThemeName,
  scaffoldTheme
} from '../utils/theme-scaffold';

export interface CreateOptions {
  yes?: boolean;
  skipInstall?: boolean;
  directories?: boolean;
}

export async function create(themeNameArgument?: string, options: CreateOptions = {}) {
  let themeName = themeNameArgument || '';
  let style: 'tailwind' | 'css' = 'tailwind';
  let baseColor: BaseColor = 'doks';
  let accentColor: AccentColor = 'ghost';
  let radius: Radius = '0.625rem';
  let colorScheme: ColorScheme = 'Auto';
  let packageManager: PackageManager = 'npm';
  let authorName = 'Theme Author';
  let authorEmail = 'hello@example.com';
  let optionalComponents = ['newsletter-form', 'author-card'];
  let installDependencies = !options.skipInstall;

  if (!options.yes) {
    if (!process.stdin.isTTY) {
      console.error(chalk.red('Interactive theme creation requires a TTY. Pass --yes (and a theme name) to use defaults.'));
      process.exitCode = 1;
      return;
    }
    let cancelled = false;
    const response = await prompts([
      ...(!themeName ? [{ type: 'text' as const, name: 'themeName', message: 'What should the theme be called?', initial: 'my-ghost-theme' }] : []),
      { type: 'select', name: 'style', message: 'Which styling system?', choices: [{ title: 'Tailwind CSS', value: 'tailwind' }, { title: 'Vanilla CSS', value: 'css' }], initial: 0 },
      { type: 'select', name: 'baseColor', message: 'Choose a base palette', choices: [{ title: 'Doks (Recommended)', value: 'doks', description: 'Warm editorial surfaces in light and dark' }, ...['zinc', 'slate', 'stone', 'gray', 'neutral'].map(value => ({ title: value[0].toUpperCase() + value.slice(1), value }))], initial: 0 },
      { type: 'select', name: 'accentColor', message: 'Choose an accent color', choices: [{ title: 'Ghost publication accent (recommended)', value: 'ghost' }, { title: 'Doks / Monochrome', value: 'doks' }, ...['indigo', 'violet', 'blue', 'emerald', 'rose', 'orange', 'zinc'].map(value => ({ title: value[0].toUpperCase() + value.slice(1), value }))], initial: 0 },
      { type: 'select', name: 'radius', message: 'Choose a border radius', choices: [{ title: 'Doks (10px)', value: '0.625rem' }, { title: 'Medium', value: '0.5rem' }, { title: 'Small', value: '0.25rem' }, { title: 'Large', value: '0.75rem' }, { title: 'Extra large', value: '1rem' }, { title: 'None', value: '0' }, { title: 'Pill', value: '9999px' }], initial: 0 },
      { type: 'select', name: 'colorScheme', message: 'Choose the initial color scheme', choices: ['Auto', 'Light', 'Dark'].map(value => ({ title: value, value })), initial: 0 },
      { type: 'multiselect', name: 'optionalComponents', message: 'Add optional starter components', choices: [{ title: 'Newsletter form', value: 'newsletter-form', selected: true }, { title: 'Author card', value: 'author-card', selected: true }, { title: 'Pricing table', value: 'pricing-table', selected: false }], hint: '- Space to select. Return to submit' },
      { type: 'select', name: 'packageManager', message: 'Choose a package manager', choices: ['npm', 'pnpm', 'yarn', 'bun'].map(value => ({ title: value, value })), initial: 0 },
      { type: 'text', name: 'authorName', message: 'Theme author name', initial: 'Theme Author' },
      { type: 'text', name: 'authorEmail', message: 'Theme author email', initial: 'hello@example.com', validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? true : 'Enter a valid email address' },
      ...(!options.skipInstall ? [{ type: 'confirm' as const, name: 'installDependencies', message: 'Install dependencies now?', initial: true }] : [])
    ], {
      onCancel: () => {
        cancelled = true;
        console.log(chalk.yellow('\nTheme creation cancelled.'));
      }
    });
    if (cancelled) return;
    themeName = response.themeName || themeName;
    style = response.style || style;
    baseColor = response.baseColor || baseColor;
    accentColor = response.accentColor || accentColor;
    radius = response.radius || radius;
    colorScheme = response.colorScheme || colorScheme;
    optionalComponents = response.optionalComponents || [];
    packageManager = response.packageManager || packageManager;
    authorName = response.authorName || authorName;
    authorEmail = response.authorEmail || authorEmail;
    if (typeof response.installDependencies === 'boolean') installDependencies = response.installDependencies;
  }

  try {
    themeName = sanitizeThemeName(themeName);
  } catch (error: any) {
    console.error(chalk.red(error.message));
    process.exitCode = 1;
    return;
  }

  const spinner = ora(`Creating Ghost theme "${themeName}"...`).start();
  try {
    const includeNewsletter = optionalComponents.includes('newsletter-form');
    const includeAuthorCard = optionalComponents.includes('author-card');
    const includePricing = optionalComponents.includes('pricing-table');
    const scaffold = scaffoldTheme({
      parentDirectory: process.cwd(), themeName, style, colorScheme, packageManager,
      authorName, authorEmail,
      includeNewsletter, includeAuthorCard, includePricing, includeDirectories: options.directories
    });
    const themeConfig: ThemeConfig = { style, baseColor, accentColor, radius };
    const config = buildGhostcnConfig(themeConfig);
    initializeThemeProject({ themeRoot: scaffold.themeRoot, config });

    const components = [...new Set([...REQUIRED_STARTER_COMPONENTS, ...optionalComponents,
      ...(options.directories ? DIRECTORY_COMPONENTS : [])])];
    for (const componentName of components) {
      await installComponent({ themeRoot: scaffold.themeRoot, componentName, config, overwrite: true });
    }
    spinner.succeed(chalk.green(`Created ${themeName} with ${components.length} components.`));

    if (installDependencies) {
      console.log(chalk.dim(`Installing dependencies with ${packageManager}...`));
      const installed = spawnSync(packageManager, ['install'], {
        cwd: scaffold.themeRoot,
        stdio: 'inherit',
        shell: process.platform === 'win32'
      });
      if (installed.status !== 0) {
        process.exitCode = 1;
        installDependencies = false;
        console.warn(chalk.yellow(`Dependency installation did not finish. The generated theme is intact; run "${packageManager} install" inside it.`));
      }
    }

    const run = packageManager === 'npm' ? 'npm run' : `${packageManager} run`;
    console.log(`\n${chalk.bold.green('Your Ghost theme files are ready.')}`);
    console.log(`  ${chalk.cyan(`cd ${path.basename(scaffold.themeRoot)}`)}`);
    if (!installDependencies) console.log(`  ${chalk.cyan(`${packageManager} install`)}`);
    console.log(`  ${chalk.cyan(`${run} dev`)}\n`);
    console.log('The dev command watches CSS; it does not start Ghost.');
    console.log('Move this folder into your local Ghost content/themes directory, restart Ghost,');
    console.log('then activate the theme in Ghost Admin → Settings → Design → Change theme.');
    console.log(`Open your Ghost site to preview. See README.md for the full workflow.`);
    console.log(`For upload: ${run} test → ${run} validate → ${run} zip.\n`);
  } catch (error: any) {
    spinner.fail(chalk.red(error.message));
    process.exitCode = 1;
  }
}

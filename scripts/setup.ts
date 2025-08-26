#!/usr/bin/env node --experimental-strip-types

import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import inquirer from 'inquirer';
import { $ } from 'zx';

export const sh: typeof $ = $({ stdio: ['inherit', 'inherit', 'inherit'] });

/** Interactive setup for configuring project metadata and initial publishing. */
const PACKAGE_FILE = 'package.json' as const;
const JSR_FILE = 'jsr.json' as const;

interface SetupAnswers {
  github: string;
  repo: string;
}

/**
 * Validates that a prompt answer is not empty.
 * @param input - Raw user input.
 * @param field - Name of the field being validated.
 * @returns `true` if the input is non-empty, otherwise an error message.
 */
const validateNonEmpty = (input: string, field: string): boolean | string =>
  input.trim() !== '' || `Please enter a ${field}.`;

/**
 * Prompts the user for GitHub account and repository information.
 * @returns The validated prompt answers.
 */
const promptUser = async (): Promise<SetupAnswers> =>
  inquirer.prompt([
    {
      name: 'github',
      message: 'GitHub username or organization:',
      type: 'input',
      validate: (input: string) => validateNonEmpty(input, 'GitHub name'),
    },
    {
      name: 'repo',
      message: 'Repository name:',
      type: 'input',
      validate: (input: string) => validateNonEmpty(input, 'repository name'),
    },
  ]);

interface PackageJson {
  name?: string;
  repository?: { type: string; url: string };
  bugs?: { url: string };
  homepage?: string;
  [key: string]: unknown;
}

interface JsrJson {
  name?: string;
  [key: string]: unknown;
}

/**
 * Reads, transforms, and writes a JSON file.
 * @param file - JSON file path relative to the project root.
 * @param transform - Transformation applied to the parsed JSON object.
 * @returns The updated JSON object.
 */
const modifyJsonFile = async <T extends Record<string, unknown>>(
  file: string,
  transform: (json: T) => T,
): Promise<T> => {
  const filePath = resolve(process.cwd(), file);
  const json = JSON.parse(await readFile(filePath, 'utf8')) as T;
  const updated = transform(json);
  await writeFile(filePath, `${JSON.stringify(updated, null, 2)}\n`);
  // Use Biome to format the JSON file
  await sh`biome format ${filePath}`;
  return updated;
};

/**
 * Updates project metadata in both package.json and jsr.json.
 * @param github - GitHub username or organization.
 * @param repo - Repository name.
 * @returns The scoped package name.
 */
const updateProjectMetadata = async (
  github: string,
  repo: string,
): Promise<string> => {
  const packageName = `@${github}/${repo}`;

  await modifyJsonFile<PackageJson>(PACKAGE_FILE, (packageJson) => ({
    ...packageJson,
    name: packageName,
    repository: {
      type: 'git',
      url: `git+https://github.com/${github}/${repo}.git`,
    },
    bugs: { url: `https://github.com/${github}/${repo}/issues` },
    homepage: `https://github.com/${github}/${repo}#readme`,
  }));

  await modifyJsonFile<JsrJson>(JSR_FILE, (jsrJson) => ({
    ...jsrJson,
    name: packageName,
  }));

  return packageName;
};

/**
 * Publishes the package to NPM and JSR, prompting for login if necessary.
 */
const initialPublish = async (): Promise<void> => {
  console.log(
    'Starting initial publish to NPM and JSR. You may be prompted to log in.',
  );
  // These are interactive prompts so we configure zx accordingly
  await sh`npm config set registry https://registry.npmjs.org/`;
  await sh`npm login`;
  await sh`npm publish --access public`;
  await sh`npx jsr publish`;
};

/**
 * Executes the interactive setup if the project has not already been configured.
 */
const main = async (): Promise<void> => {
  try {
    const packageJson = JSON.parse(
      await readFile(resolve(process.cwd(), PACKAGE_FILE), 'utf8'),
    ) as PackageJson;
    if (packageJson.name && packageJson.name !== 'not-set') {
      console.log('Project already initialized; skipping setup.');
      return;
    }

    const { github, repo } = await promptUser();
    const packageName = await updateProjectMetadata(github, repo);
    console.log(`Updated package name to ${packageName}`);
    await initialPublish();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

void main();

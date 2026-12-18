#!/usr/bin/env node
// Copyright (c) 2026 Hachly Limited and contributors
// SPDX-License-Identifier: MIT

import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const REPO = process.env.MADOPS_SOURCE_REPO || 'https://github.com/hachly/madops.git';
const FRESH_MS = 24 * 60 * 60 * 1000;
const LOCK_STALE_MS = 10 * 60 * 1000;
const LOCK_WAIT_MS = 5 * 60 * 1000;

function cacheRoot() {
  const env = process.env;
  if (env.MADOPS_SOURCE_DIR) return path.resolve(env.MADOPS_SOURCE_DIR);
  if (env.XDG_CACHE_HOME) return path.join(env.XDG_CACHE_HOME, 'madops');
  if (process.platform === 'win32' && env.LOCALAPPDATA) return path.join(env.LOCALAPPDATA, 'madops', 'cache');
  return path.join(homedir(), '.cache', 'madops');
}

const ROOT = cacheRoot();
const COPY = path.join(ROOT, 'source');
const STAMP = path.join(ROOT, 'source.json');
const LOCK = path.join(ROOT, 'source.lock');

class Stop extends Error {}

function git(args, cwd) {
  const run = spawnSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
  if (run.error) throw new Stop(`git could not run (${run.error.message}). Install git to read the madOps source.`);
  if (run.status !== 0) throw new Stop(`git ${args[0]} failed: ${(run.stderr || run.stdout).trim().split('\n').slice(-3).join(' ')}`);
  return run.stdout.trim();
}

function readStamp() {
  try {
    const stamp = JSON.parse(readFileSync(STAMP, 'utf8'));
    return stamp && typeof stamp.fetchedAt === 'number' && typeof stamp.repo === 'string' && existsSync(path.join(COPY, '.git')) ? stamp : null;
  } catch {
    return null;
  }
}

function readOnly(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) readOnly(full);
    else if (entry.isFile()) chmodSync(full, statSync(full).mode & 0o555);
  }
}

function writable(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) writable(full);
    else if (entry.isFile()) chmodSync(full, statSync(full).mode | 0o200);
  }
}

function remove(dir) {
  if (!existsSync(dir)) return;
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    writable(dir);
    rmSync(dir, { recursive: true, force: true });
  }
}

function fetchCopy() {
  const fresh = `${COPY}.new-${process.pid}`;
  const old = `${COPY}.old-${process.pid}`;
  remove(fresh);
  try {
    git(['clone', '--quiet', '--depth', '1', '--single-branch', '--no-tags', REPO, fresh]);
    const commit = git(['rev-parse', 'HEAD'], fresh);
    const committedAt = git(['show', '-s', '--format=%cI', 'HEAD'], fresh);
    readOnly(fresh);
    if (existsSync(COPY)) renameSync(COPY, old);
    renameSync(fresh, COPY);
    writeFileSync(STAMP, `${JSON.stringify({ repo: REPO, commit, committedAt, fetchedAt: Date.now() }, null, 2)}\n`);
  } finally {
    remove(fresh);
    remove(old);
  }
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function takeLock() {
  try {
    mkdirSync(ROOT, { recursive: true });
    mkdirSync(LOCK);
    return 'taken';
  } catch (error) {
    if (error.code !== 'EEXIST') return 'denied';
    let age;
    try {
      age = Date.now() - lstatSync(LOCK).mtimeMs;
    } catch {
      return takeLock();
    }
    if (age <= LOCK_STALE_MS) return 'busy';
    rmSync(LOCK, { recursive: true, force: true });
    return takeLock();
  }
}

function ensureCopy(refresh) {
  const stamp = readStamp();
  const due = refresh || !stamp || stamp.repo !== REPO || Date.now() - stamp.fetchedAt > FRESH_MS;
  if (!due) return { stamp, note: null };
  const started = Date.now();
  for (let lock = takeLock(); lock !== 'taken'; lock = takeLock()) {
    const other = readStamp();
    const usable = other && other.repo === REPO ? other : null;
    if (lock === 'denied') {
      if (usable) return { stamp: usable, note: `Could not refresh the copy, since ${ROOT} cannot be written here; it is from ${new Date(usable.fetchedAt).toISOString()}.` };
      throw new Stop(`${ROOT} cannot be written here. Allow writing there, or set MADOPS_SOURCE_DIR to a folder that can be written.`);
    }
    if (usable) return { stamp: usable, note: 'Another run is refreshing the copy; this answer uses the copy already here.' };
    if (Date.now() - started > LOCK_WAIT_MS) throw new Stop(`Another run has been fetching the source for over ${LOCK_WAIT_MS / 60000} minutes (${LOCK}). Remove that folder if no fetch is running.`);
    sleep(2000);
  }
  try {
    fetchCopy();
  } catch (error) {
    if (stamp && stamp.repo === REPO) return { stamp, note: `Could not refresh the copy (${error.message}); it is from ${new Date(stamp.fetchedAt).toISOString()}.` };
    throw error;
  } finally {
    rmSync(LOCK, { recursive: true, force: true });
  }
  return { stamp: readStamp(), note: null };
}

function has(relative) {
  return existsSync(path.join(COPY, relative));
}

function dirsIn(relative) {
  const full = path.join(COPY, relative);
  if (!existsSync(full)) return [];
  return readdirSync(full, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

function filesIn(relative, extension) {
  const full = path.join(COPY, relative);
  if (!existsSync(full)) return [];
  return readdirSync(full).filter((name) => name.endsWith(extension)).sort();
}

function map() {
  const lines = [];
  const tsModules = dirsIn('packages/modules').filter((name) => has(`packages/modules/${name}/src`));
  const tsParts = dirsIn('packages/platform').filter((name) => has(`packages/platform/${name}/src`));
  if (tsModules.length > 0) {
    lines.push(`Server (TypeScript): packages/modules/<module>/src, modules ${tsModules.join(', ')}.`);
    if (tsParts.length > 0) lines.push(`  packages/platform/<part>/src, the shared parts: ${tsParts.join(', ')}.`);
  }
  if (has('apps/web/src/api/tools.generated.ts')) lines.push('Every tool by name, with its input and output types: apps/web/src/api/tools.generated.ts.');
  const features = filesIn('features', '.json');
  if (features.length > 0) lines.push(`What each feature does, in words, with its tools and acceptance cases (permission cases too): features/<module>.json (${features.length} files).`);
  if (has('acceptance')) lines.push('Acceptance tests for those cases: acceptance/<module>/.');
  if (has('specs')) lines.push('Formal specifications: specs/.');
  const migrations = [...dirsIn('packages/modules').map((name) => `packages/modules/${name}/migrations`), ...dirsIn('packages/platform').map((name) => `packages/platform/${name}/migrations`)].filter(has);
  if (migrations.length > 0) lines.push('Database tables: packages/modules/<module>/migrations/*.sql and packages/platform/<part>/migrations/*.sql.');
  if (has('apps/web/src/locales/en')) lines.push('The words the app shows: apps/web/src/locales/en/*.json; the product\'s terms: tools/feature-lists/terms.json.');
  if (has('apps/web/src')) lines.push('The web app: apps/web/src.');
  if (has('tools/cli/src')) lines.push('The CLI: tools/cli/src.');
  if (has('selfhost')) lines.push('Running it yourself: selfhost/ and README.md.');
  return lines;
}

function main(argv) {
  const unknown = argv.filter((arg) => arg !== '--refresh');
  if (unknown.length > 0) throw new Stop(`Unknown argument ${unknown[0]}. Usage: node source.mjs [--refresh]`);
  const { stamp, note } = ensureCopy(argv.includes('--refresh'));
  if (!stamp) throw new Stop('The copy is missing after the fetch.');
  const out = [
    `madOps source: ${COPY}`,
    `From ${stamp.repo}, commit ${stamp.commit.slice(0, 12)} of ${stamp.committedAt}, fetched ${new Date(stamp.fetchedAt).toISOString()}.`,
    'A read-only reference copy: read and search it, never edit it. Cite paths relative to it, with the commit.',
  ];
  if (note) out.push(note);
  out.push('', ...map());
  process.stdout.write(`${out.join('\n')}\n`);
}

try {
  main(process.argv.slice(2));
} catch (error) {
  process.stderr.write(`Could not read the madOps source: ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}

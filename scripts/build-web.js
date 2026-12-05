#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'www');

const FILES = [
  'index.html',
  'i18n.js',
  'privacy.html',
  'manifest.json'
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const file of FILES) {
  const src = path.join(root, file);
  const dst = path.join(outDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required file: ${file}`);
  }
  fs.copyFileSync(src, dst);
}

fs.cpSync(path.join(root, 'assets'), path.join(outDir, 'assets'), { recursive: true });
console.log(`Built Capacitor web bundle in ${outDir}`);

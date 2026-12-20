'use strict';

const { mkdirSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const sass = require('sass');

const root = resolve(__dirname, '..');
const css = sass.compile(resolve(root, 'scss/dehalo.scss'), { style: 'expanded' }).css;
// Compile the resulting CSS, not the SCSS, so the two builds share one random sample.
const min = sass.compileString(css, { style: 'compressed' }).css;

mkdirSync(resolve(root, 'css'), { recursive: true });
writeFileSync(resolve(root, 'css/dehalo.css'), css + '\n');
writeFileSync(resolve(root, 'css/dehalo.min.css'), min + '\n');

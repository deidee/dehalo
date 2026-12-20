'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const sass = require('sass');
const { deHalo, randomizeDeHalo } = require('../js/dehalo.js');

function channels(value) {
    return value.match(/[\d.]+/g).map(Number);
}

function checkRange([r, g, b]) {
    assert.ok(r >= 224 && r <= 255);
    assert.ok(g >= 160 && g <= 255);
    assert.ok(b >= 0 && b <= 31);
}

test('JS colour endpoints, default alpha and explicit alpha', () => {
    const original = Math.random;
    try {
        Math.random = () => 0;
        assert.equal(deHalo(), 'rgb(224, 160, 0)');
        assert.equal(deHalo(.5), 'rgba(224, 160, 0, 0.5)');
        assert.equal(deHalo(0), 'rgba(224, 160, 0, 0)');
        Math.random = () => 1 - Number.EPSILON;
        assert.equal(deHalo(1), 'rgb(255, 255, 31)');
    } finally {
        Math.random = original;
    }

    for (const alpha of [-1, 2, NaN, Infinity, '0.5']) {
        assert.throws(() => deHalo(alpha), RangeError);
    }
});

test('JS samples remain in the specified channel ranges', () => {
    const colors = new Set();
    for (let i = 0; i < 2048; i++) {
        const color = deHalo(.5);
        checkRange(channels(color));
        assert.equal(channels(color)[3], .5);
        colors.add(color);
    }
    assert.ok(colors.size > 1000);
});

test('per-element randomization respects scope and sets a local variable', () => {
    const createElement = () => ({
        style: {
            values: {},
            setProperty(name, value) { this.values[name] = value; }
        }
    });
    const first = createElement();
    const second = createElement();
    const root = {
        ...createElement(),
        matches: (selector) => selector === '[data-dehalo]',
        querySelectorAll: (selector) => {
            assert.equal(selector, '[data-dehalo]');
            return [first, second];
        }
    };
    assert.equal(randomizeDeHalo(root), 3);
    for (const item of [root, first, second]) {
        const values = channels(item.style.values['--dehalo']);
        checkRange(values);
        assert.equal(values[3], .5);
    }
    assert.equal(randomizeDeHalo({querySelectorAll: () => []}), 0);
    assert.throws(() => randomizeDeHalo(root, 2), RangeError);
});

test('Sass API generates valid colours and includes CSS utilities', () => {
    const css = sass.compileString(
        '@use "dehalo" as halo;\n' +
        Array.from({length: 128}, (_, i) => `.sample-${i} { color: halo.deHalo(.5); }`).join('\n'),
        { loadPaths: [resolve(__dirname, '../scss')] }
    ).css;
    const samples = [...css.matchAll(/\.sample-\d+\s*\{\s*color:\s*rgba\(([^)]+)\)/g)];
    assert.equal(samples.length, 128);
    for (const sample of samples) {
        const values = channels(sample[1]);
        checkRange(values);
        assert.equal(values[3], .5);
    }
    for (const property of ['bg', 'border', 'fill', 'stroke', 'text']) {
        assert.match(css, new RegExp('\\.' + property + '-dehalo'));
    }
});

test('readable and minified builds contain the same compiled CSS', () => {
    const css = readFileSync(resolve(__dirname, '../css/dehalo.css'), 'utf8');
    const min = readFileSync(resolve(__dirname, '../css/dehalo.min.css'), 'utf8');
    assert.equal(sass.compileString(css, {style: 'compressed'}).css.trim(), min.trim());
    const opaque = css.match(/--dehalo:\s*(?:rgb\()?(\d+,\s*\d+,\s*\d+)\)?;/);
    const translucent = css.match(/--dehalo-t:\s*rgba\(([^)]+)\);/);
    assert.ok(opaque && translucent);
    checkRange(channels(opaque[1]));
    assert.deepEqual(channels(translucent[1]), [...channels(opaque[1]), .5]);
});

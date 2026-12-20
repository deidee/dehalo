'use strict';

/**
 * Generate an independent deHalo colour.
 * The default is opaque, as in deJade; use .5 for the original fill principle.
 * @param {number} [alpha=1] Opacity, from 0 to 1.
 * @returns {string} A CSS RGB(A) colour.
 */
function deHalo(alpha = 1) {
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
        throw new RangeError('Opacity must be a number from 0 to 1.');
    }

    const r = 224 + Math.floor(Math.random() * 32);
    const g = 160 + Math.floor(Math.random() * 96);
    const b = Math.floor(Math.random() * 32);

    return alpha === 1
        ? `rgb(${r}, ${g}, ${b})`
        : `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Give each [data-dehalo] element its own colour, using one CSS variable.
 * Nothing is animated or changed automatically.
 * @param {Document|Element|DocumentFragment} [root=document]
 * @param {number} [alpha=.5]
 * @returns {number} Number of elements coloured.
 */
function randomizeDeHalo(root = document, alpha = .5) {
    const elements = Array.from(root.querySelectorAll('[data-dehalo]'));

    if (typeof root.matches === 'function' && root.matches('[data-dehalo]')) {
        elements.unshift(root);
    }

    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
        throw new RangeError('Opacity must be a number from 0 to 1.');
    }

    for (const element of elements) {
        element.style.setProperty('--dehalo', deHalo(alpha));
    }

    return elements.length;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { deHalo, randomizeDeHalo };
}

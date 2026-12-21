'use strict';
// Runs the Rattle-built core directly. Needs AFW_CORE pointing at the binary
// (and Docker when not on x86_64 Linux). Skipped when the binary is missing.
const test = require('node:test');
const assert = require('node:assert');
const rattle = require('../core/rattle');

const cases = [
  ['W', '/home/u/app', '/home/u/app/src/a.js', 'allow'],
  ['W', '/home/u/app', '/home/u/app', 'allow'],
  ['W', '/home/u/app', '/home/u/app//./src/./x', 'allow'],
  ['W', '/home/u/app', '/home/u/app/src/../../app/x', 'allow'],
  ['W', '/home/u/app', '/home/u/app/../../etc/x', 'deny'],
  ['W', '/home/u/app', '/home/u/apple/x', 'deny'],
  ['W', '/home/u/app', '/home/u', 'deny'],
  ['W', '/home/u/app', '/../../../home/u/app/x', 'allow'],
  ['W', '/home/u/app', '/home/u/app/.env', 'deny'],
  ['R', '/', '/home/u/.ssh/id_rsa', 'deny'],
  ['R', '/', '/home/u/app/.env', 'deny'],
  ['R', '/', '/home/u/app/.env.production', 'deny'],
  ['R', '/', '/home/u/x/../.aws/credentials', 'deny'],
  ['R', '/', '/home/u/app/src/main.js', 'allow'],
  ['R', '/', '/home/u/app/.envrc-notes.md', 'allow'],
];

test('rattle core decisions', { skip: !rattle.available() && 'core binary not installed' }, () => {
  for (const [op, root, p, want] of cases) {
    assert.strictEqual(rattle.ask(op, root, p), want, `${op} ${p} under ${root}`);
  }
});

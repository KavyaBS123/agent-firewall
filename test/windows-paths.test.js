// Windows paths use backslashes. These used to slip past the secret check.
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { isSecret, inside } = require('../core/policy');
const { analyse } = require('../core/shell');

test('Windows secret paths are caught', () => {
  for (const p of [
    'C:\\Users\\dev\\project\\.env',
    'C:\\Users\\dev\\project\\.env.production',
    'C:\\Users\\dev\\.ssh\\id_rsa',
    'C:\\Users\\dev\\.aws\\credentials',
    'C:/Users/dev/project/.env',
  ]) assert.ok(isSecret(p), p);
  assert.ok(!isSecret('C:\\Users\\dev\\project\\src\\app.js'));
});

test('Windows project containment', () => {
  assert.ok(inside('C:\\Users\\dev\\project\\src\\a.js', 'C:\\Users\\dev\\project'));
  assert.ok(!inside('C:\\Users\\dev\\other\\a.js', 'C:\\Users\\dev\\project'));
  assert.ok(!inside('C:\\Users\\dev\\project-evil\\a.js', 'C:\\Users\\dev\\project'));
});

test('Windows shells are treated as opaque', () => {
  for (const c of ['powershell -c "Get-Content .env"', 'cmd /c type .env', 'PowerShell.exe Get-Content .env']) {
    assert.ok(analyse(c).some(a => a.kind === 'deny'), c);
  }
});

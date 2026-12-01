'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { renderRelease } = require('./index');
test('groups conventional messages', () => { const out = renderRelease('feat: add export\nfix: avoid crash', '1.0.0'); assert.ok(out.includes('## Features\n\n- add export')); assert.ok(out.includes('## Fixes\n\n- avoid crash')); });
test('keeps unclassified messages', () => assert.ok(renderRelease('update build', '2.0.0').includes('## Other Changes')));
test('validates semantic versions', () => assert.throws(() => renderRelease('', 'latest')));

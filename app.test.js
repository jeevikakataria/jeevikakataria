const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('App exports an Express function', () => {
  assert.strictEqual(typeof app, 'function');
});

test('Basic math sanity check', () => {
  assert.strictEqual(1 + 1, 2);
});

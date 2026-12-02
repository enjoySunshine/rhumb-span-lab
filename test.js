const test = require('node:test');
const assert = require('node:assert');
const { rhumbDistance } = require('./');

test('a span between two marks is a finite number', () => {
  const span = rhumbDistance([0, 0], [1, 1]);
  assert.equal(typeof span, 'number');
  assert.ok(Number.isFinite(span));
  assert.ok(span > 0);
});

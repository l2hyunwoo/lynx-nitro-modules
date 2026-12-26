// The JSC adapter must agree with Node, a correct Node-API engine, on strings and BigInt range checks.
const assert = require('node:assert/strict');
const { addon, check, finish } = require('./harness.cjs');

const bytes = (...values) => Uint8Array.from(values).buffer;
const utf8 = (text) => new TextEncoder().encode(text).buffer;
const strings = {
  ascii: utf8('hello'), empty: utf8(''), nul: bytes(0x61, 0, 0x62), korean: utf8('한글 문자열'), emoji: utf8('🙂👍🏽'),
  'lone continuation': bytes(0x80), 'truncated 3-byte': bytes(0xe2, 0x82), overlong: bytes(0xc0, 0xaf),
  surrogate: bytes(0xed, 0xa0, 0x80), 'above U+10FFFF': bytes(0xf4, 0x90, 0x80, 0x80), 'five-byte lead': bytes(0xf8, 0x88, 0x80, 0x80, 0x80),
};
let seed = 7;
const random = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
for (let n = 0; n < 2000; n++) strings[`random ${n}`] = Uint8Array.from({ length: Math.floor(random() * 12) }, () => Math.floor(random() * 256)).buffer;

const bigints = [0n, 1n, -1n, -0n, -7362572367826385n, 2n ** 63n - 1n, 2n ** 63n, -(2n ** 63n), -(2n ** 63n) - 1n, 2n ** 64n - 1n, 2n ** 64n, 2n ** 70n, -(2n ** 70n)];

const mismatches = { strings: [], bigints: [] };
for (const [name, buffer] of Object.entries(strings)) if (!addon.jscAdapterString(buffer)) mismatches.strings.push(name);
for (const value of bigints) {
  const [au, nu, ai, ni] = addon.jscAdapterBigInt(value);
  if (au !== nu || ai !== ni) mismatches.bigints.push(`${value}: uint64 ${au}/${nu}, int64 ${ai}/${ni}`);
}
check('strings match Node', () => assert.deepEqual(mismatches.strings, []));
check('BigInt lossless matches Node', () => assert.deepEqual(mismatches.bigints, []));
check('properties keep their name and attributes', () => {
  for (const name of [Symbol('key'), 'key']) {
    for (let bits = 0; bits < 8; bits++) {
      const expected = { value: 7, writable: (bits & 1) !== 0, enumerable: (bits & 2) !== 0, configurable: (bits & 4) !== 0 };
      const object = addon.jscAdapterDefine({}, name, 7, bits);
      assert.deepEqual(Reflect.ownKeys(object).length, 2);
      assert.deepEqual([Object.getOwnPropertyDescriptor(object, 'plain'), Object.getOwnPropertyDescriptor(object, name)], [expected, expected]);
    }
  }
});
finish({ suite: 'jsc-adapter', observed: { strings: Object.keys(strings).length, bigints: bigints.length, mismatches } });
addon.detach('task');

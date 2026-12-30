import assert from 'node:assert/strict';
import { decodePostcodeArea, calculateUKStampDuty } from './src/index.js';
const d = decodePostcodeArea('LA11 6AA');
assert.equal(d.valid, true);
assert.equal(d.area, 'LA');
const s = calculateUKStampDuty(325000, 'england', 'standard');
assert.equal(s.tax, 6250);
console.log('PASS uk-postcode-sdlt-mcp');
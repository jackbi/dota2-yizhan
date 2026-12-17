import assert from 'node:assert/strict';
import { trends } from '../src/lib/heroTrend.ts';

const rows = [
	{ id: 150, now: [[55487,25428],[228,74]], prior: [null,null], bans: null },
	{ id: 114, now: [[22931,12599],[200,100]], prior: [[100,50],[100,60]], bans: 350 },
];
const [bex, mk] = trends(rows, 0);
assert.equal(bex.win?.toFixed(1), '45.8');
assert.equal(bex.change, null);
assert.equal(bex.ban, null);
assert.equal(mk.ban, 100);
assert.equal(mk.win?.toFixed(1), '54.9');
assert.equal(Math.round(mk.pick! + bex.pick!), 100);
const pos = trends(rows,1);
assert.equal(pos[1].change, -10);
assert.equal(trends(rows,1,200)[1].change, null);
assert.equal(pos[1].ban, null);
assert.equal(trends(rows,2)[0].win, null);
console.log('英雄趋势测试通过');

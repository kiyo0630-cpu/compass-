// yinyang/core.js（陰陽時計の計算）のテスト。
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_YEAR_WEIGHT, TERMS, SHICHEN, sunLongitude, yearYang, dayYang, blend, balanceAt, split, verdict,
  crossings, dayRange, termIndex, termAt, termsOfYear, shichenAt, seasonAt, dayQuarter, taijiPath,
} from '../yinyang/core.js';

const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg ?? ''} expected ${expected} ± ${tol}, got ${actual}`);
const wrap180 = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

// 二至二分の瞬間（UTC）。暦要項などで公表されている値。
const SOLAR_EVENTS = [
  ['2024-03-20T03:06Z', 0], ['2024-06-20T20:51Z', 90], ['2024-09-22T12:44Z', 180], ['2024-12-21T09:21Z', 270],
  ['2025-03-20T09:01Z', 0], ['2025-06-21T02:42Z', 90], ['2025-09-22T18:19Z', 180], ['2025-12-21T15:03Z', 270],
  ['2026-03-20T14:46Z', 0], ['2026-06-21T08:24Z', 90], ['2026-09-23T00:05Z', 180], ['2026-12-21T20:50Z', 270],
  ['2027-03-20T20:25Z', 0], ['2027-06-21T14:11Z', 90], ['2027-09-23T06:02Z', 180], ['2027-12-22T02:42Z', 270],
];

test('sunLongitude: 二至二分の瞬間に 0°/90°/180°/270° になる（誤差 0.01° 以内）', () => {
  for (const [iso, deg] of SOLAR_EVENTS) {
    near(wrap180(sunLongitude(Date.parse(iso)) - deg), 0, 0.01, iso);
  }
});

test('yearYang: 冬至 0 → 春分 50 → 夏至 100 → 秋分 50', () => {
  near(yearYang(270), 0, 1e-9);
  near(yearYang(0), 50, 1e-9);
  near(yearYang(90), 100, 1e-9);
  near(yearYang(180), 50, 1e-9);
});

test('dayYang: 0時 0 → 6時 50 → 12時 100 → 18時 50', () => {
  near(dayYang(0), 0, 1e-9);
  near(dayYang(6), 50, 1e-9);
  near(dayYang(12), 100, 1e-9);
  near(dayYang(18), 50, 1e-9);
  near(dayYang(24), 0, 1e-9);
});

test('blend: 重み 0 は一日だけ、1 は一年だけ、既定は 25:75', () => {
  assert.equal(blend(20, 80, 0), 80);
  assert.equal(blend(20, 80, 1), 20);
  assert.equal(DEFAULT_YEAR_WEIGHT, 0.25);
  near(blend(0, 100), 75, 1e-9);
});

test('balanceAt: 冬至の夜半は陰が極まり、夏至の正午は陽が極まる', () => {
  // 現地時刻で組み立てる（一日の成分は現地の時刻だけで決まる）
  const winterMidnight = balanceAt(new Date(2026, 11, 22, 0, 0, 0));
  near(winterMidnight.yang, 0, 0.1);
  assert.deepEqual(split(winterMidnight.yang), { yin: 100, yang: 0 });

  const summerNoon = balanceAt(new Date(2026, 5, 21, 12, 0, 0));
  near(summerNoon.yang, 100, 0.1);
  assert.deepEqual(split(summerNoon.yang), { yin: 0, yang: 100 });

  // 冬至の正午は一日が陽 100、一年が陽 0 → 75
  near(balanceAt(new Date(2026, 11, 22, 12, 0, 0)).yang, 75, 0.1);
});

test('balanceAt: 朝は陽が伸び、夕方は陰が伸びる', () => {
  assert.equal(balanceAt(new Date(2026, 3, 10, 8, 0, 0)).rising, true);
  assert.equal(balanceAt(new Date(2026, 3, 10, 16, 0, 0)).rising, false);
  // rate は数値微分と合う
  const t = new Date(2026, 3, 10, 9, 30, 0);
  const before = balanceAt(new Date(t.getTime() - 60000)).yang;
  const after = balanceAt(new Date(t.getTime() + 60000)).yang;
  near(balanceAt(t).rate, (after - before) * 30, 1e-3);
});

test('split: 足して 100 の整数になり、範囲外は丸める', () => {
  assert.deepEqual(split(54.6), { yin: 45, yang: 55 });
  assert.deepEqual(split(-3), { yin: 100, yang: 0 });
  assert.deepEqual(split(130), { yin: 0, yang: 100 });
  for (let v = 0; v <= 100; v += 0.7) {
    const s = split(v);
    assert.equal(s.yin + s.yang, 100);
  }
});

test('verdict: 割合に応じた言葉', () => {
  assert.equal(verdict(95), '陽が極まる');
  assert.equal(verdict(70), '陽が優勢');
  assert.equal(verdict(50), '陰陽が拮抗');
  assert.equal(verdict(30), '陰が優勢');
  assert.equal(verdict(5), '陰が極まる');
});

test('crossings: 春分は 6時と18時、冬は遅く明けて早く暮れる', () => {
  const eq = crossings(0);
  near(eq.up, 6, 1e-9);
  near(eq.down, 18, 1e-9);

  const winter = crossings(270);
  near(winter.up, 7.298, 0.01);   // 7:18 ごろ
  near(winter.down, 16.702, 0.01); // 16:42 ごろ

  const summer = crossings(90);
  near(summer.up, 4.702, 0.01);
  near(summer.down, 19.298, 0.01);

  // 入れ替わる時刻で実際に 50 になる
  for (const lon of [0, 45, 90, 200, 270, 300]) {
    const c = crossings(lon);
    near(blend(yearYang(lon), dayYang(c.up)), 50, 1e-9);
    near(blend(yearYang(lon), dayYang(c.down)), 50, 1e-9);
  }
});

test('crossings: 一年の重みが大きく入れ替わらない日は null', () => {
  assert.equal(crossings(270, 0.6), null);
  assert.equal(crossings(270, 1), null);
  // 重み 50% の冬至は正午に 50 へ触れるだけで、陽は上回らない
  assert.equal(crossings(270, 0.5), null);
  assert.notEqual(crossings(270, 0.4), null);
  assert.notEqual(crossings(260, 0.5), null);
});

test('dayRange: その日の最小と最大', () => {
  const r = dayRange(270);
  near(r.min, 0, 1e-9);
  near(r.max, 75, 1e-9);
});

test('termIndex / termAt: 節気の名前と境目', () => {
  assert.equal(TERMS.length, 24);
  assert.equal(TERMS[termIndex(0)], '春分');
  assert.equal(TERMS[termIndex(14.99)], '春分');
  assert.equal(TERMS[termIndex(15)], '清明');
  assert.equal(TERMS[termIndex(270)], '冬至');
  assert.equal(TERMS[termIndex(359.9)], '啓蟄');

  // 2027-01-01 05:00 JST は冬至の期間で、次は小寒（1/5）
  const t = termAt(Date.parse('2026-12-31T20:00Z'));
  assert.equal(t.name, '冬至');
  assert.equal(t.next.name, '小寒');
  near(t.startMs, Date.parse('2026-12-21T20:50Z'), 20 * 60000, '冬至の瞬間');
  near(wrap180(sunLongitude(t.next.ms) - 285), 0, 1e-4, '小寒の瞬間の黄経');
  assert.ok(t.startMs < Date.parse('2026-12-31T20:00Z') && t.next.ms > Date.parse('2026-12-31T20:00Z'));
});

test('termsOfYear: 一年に 24 節気が小寒から冬至まで順に並ぶ', () => {
  for (const year of [2025, 2026, 2027, 2028]) {
    const terms = termsOfYear(year);
    assert.equal(terms.length, 24, `${year}`);
    assert.equal(terms[0].name, '小寒');
    assert.equal(terms[23].name, '冬至');
    for (let i = 1; i < terms.length; i++) {
      assert.ok(terms[i].ms > terms[i - 1].ms);
      assert.equal(terms[i].index, (terms[i - 1].index + 1) % 24);
    }
    for (const t of terms) assert.equal(new Date(t.ms).getFullYear(), year);
  }
});

test('shichenAt: 十二時辰（子の刻は 23 時から 1 時）', () => {
  assert.equal(SHICHEN.length, 12);
  assert.equal(shichenAt(23.5).name, '子');
  assert.equal(shichenAt(0.5).name, '子');
  assert.equal(shichenAt(1).name, '丑');
  assert.equal(shichenAt(4).name, '寅');
  assert.equal(shichenAt(12).name, '午');
  assert.equal(shichenAt(22.99).name, '亥');
  for (let h = 0; h < 24; h += 0.25) {
    const s = shichenAt(h);
    const from = s.from;
    const inside = from === 23 ? (h >= 23 || h < 1) : (h >= from && h < from + 2);
    assert.ok(inside, `${h} 時は ${s.name} の刻`);
  }
});

test('seasonAt: 立春・立夏・立秋・立冬で季節が変わる', () => {
  assert.equal(seasonAt(315).name, '春');
  assert.equal(seasonAt(44.9).name, '春');
  assert.equal(seasonAt(45).name, '夏');
  assert.equal(seasonAt(135).name, '秋');
  assert.equal(seasonAt(225).name, '冬');
  assert.equal(seasonAt(280).name, '冬');
  assert.equal(seasonAt(314.9).name, '冬');
});

test('dayQuarter: 一日の四分', () => {
  assert.equal(dayQuarter(3).name, '陰中の陽');
  assert.equal(dayQuarter(9).name, '陽中の陽');
  assert.equal(dayQuarter(15).name, '陽中の陰');
  assert.equal(dayQuarter(21).name, '陰中の陰');
});

test('taijiPath: 頭の半径が割合どおりで、端でも壊れない', () => {
  assert.equal(taijiPath(0.5, 80), 'M0 -80A80 80 0 0 0 0 80A40 40 0 0 1 0 0A40 40 0 0 0 0 -80Z');
  assert.equal(taijiPath(0.25, 80), 'M0 -80A80 80 0 0 0 0 80A60 60 0 0 1 0 -40A20 20 0 0 0 0 -80Z');
  assert.match(taijiPath(0, 80), /^M0 -80A80 80 0 0 0 0 80A80 80 0 0 1 0 -80A0 0 0 0 0 0 -80Z$/);
  assert.match(taijiPath(1.4, 80), /A80 80 0 0 0 0 -80Z$/);
});

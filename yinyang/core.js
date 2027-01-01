// 陰陽時計の計算部分（依存なし）。index.html とテスト（tests/yinyang.test.mjs）の両方から読む。
//
// 考え方:
//   一年 … 太陽の黄経 λ で決める。冬至(270°)で陰が極まり、春分(0°)・秋分(180°)で均衡、夏至(90°)で陽が極まる。
//   一日 … 時刻で決める。夜半(0時)で陰が極まり、朝夕(6時・18時)で均衡、日中(12時)で陽が極まる。
//   いま … 一年と一日を重み w（既定 0.25）で混ぜる。
// どの値も「陽の割合」0〜100 で持ち、陰は 100 − 陽。

const DEG = Math.PI / 180;
const DAY_MS = 86400000;
const SUN_DEG_PER_DAY = 360 / 365.2422;

/** 一年（季節）の重みの既定値。日本の緯度での太陽高度の季節変化と日変化の比（およそ 1:3）に合わせている。 */
export const DEFAULT_YEAR_WEIGHT = 0.25;

/** 二十四節気。添字 i は黄経 15°×i（春分 = 0°）。 */
export const TERMS = [
  '春分', '清明', '穀雨', '立夏', '小満', '芒種',
  '夏至', '小暑', '大暑', '立秋', '処暑', '白露',
  '秋分', '寒露', '霜降', '立冬', '小雪', '大雪',
  '冬至', '小寒', '大寒', '立春', '雨水', '啓蟄',
];

/** 十二時辰と、子午流注でその刻に当たる臓腑。from は始まりの時刻（時）。 */
export const SHICHEN = [
  { name: '子', from: 23, organ: '胆' },
  { name: '丑', from: 1, organ: '肝' },
  { name: '寅', from: 3, organ: '肺' },
  { name: '卯', from: 5, organ: '大腸' },
  { name: '辰', from: 7, organ: '胃' },
  { name: '巳', from: 9, organ: '脾' },
  { name: '午', from: 11, organ: '心' },
  { name: '未', from: 13, organ: '小腸' },
  { name: '申', from: 15, organ: '膀胱' },
  { name: '酉', from: 17, organ: '腎' },
  { name: '戌', from: 19, organ: '心包' },
  { name: '亥', from: 21, organ: '三焦' },
];

/** 四季（立春・立夏・立秋・立冬で区切る）と『素問』四気調神大論の養生。 */
export const SEASONS = [
  { name: '春', from: 315, span: '立春〜立夏', advice: '遅めに寝て早く起き、ゆったり歩く', source: '夜臥早起、広歩於庭' },
  { name: '夏', from: 45, span: '立夏〜立秋', advice: '遅めに寝て早く起き、日差しを厭わない', source: '夜臥早起、無厭於日' },
  { name: '秋', from: 135, span: '立秋〜立冬', advice: '早く寝て早く起きる', source: '早臥早起、与鶏倶興' },
  { name: '冬', from: 225, span: '立冬〜立春', advice: '早く寝て、日が昇るのを待って起きる', source: '早臥晩起、必待日光' },
];

const norm360 = (deg) => ((deg % 360) + 360) % 360;
/** 角度差を −180〜180 に畳む。 */
const wrap180 = (deg) => norm360(deg + 180) - 180;

/**
 * 太陽の視黄経（度、0〜360）。Meeus『Astronomical Algorithms』25章の簡略式で、精度はおよそ 0.01°。
 * 節気の瞬間に直すと ±15 分ほどの誤差に当たる。
 * @param {number} ms UNIX 時刻（ミリ秒）
 */
export function sunLongitude(ms) {
  const T = (ms / DAY_MS + 2440587.5 - 2451545.0) / 36525; // J2000.0 からのユリウス世紀
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * DEG;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
    + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
    + 0.000289 * Math.sin(3 * M);
  const omega = (125.04 - 1934.136 * T) * DEG;
  return norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));
}

/** 一年（季節）の陽の割合。冬至 0 → 春分 50 → 夏至 100 → 秋分 50。 */
export function yearYang(lon) {
  return 50 + 50 * Math.sin(lon * DEG);
}

/** 一日の陽の割合。0時 0 → 6時 50 → 12時 100 → 18時 50。 */
export function dayYang(hours) {
  return 50 - 50 * Math.cos((hours / 12) * Math.PI);
}

/** 一年と一日を重み w（一年の取り分、0〜1）で混ぜる。 */
export function blend(year, day, w = DEFAULT_YEAR_WEIGHT) {
  return w * year + (1 - w) * day;
}

/** Date の現地時刻を 0〜24 の小数で返す。 */
export function localHours(date) {
  return date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600;
}

/**
 * ある瞬間の陰陽。
 * @param {Date} date
 * @param {number} [w] 一年の重み
 * @returns {{lon:number, hours:number, year:number, day:number, yang:number, rate:number, rising:boolean}}
 *   rate は陽の増減（ポイント / 時）。
 */
export function balanceAt(date, w = DEFAULT_YEAR_WEIGHT) {
  const lon = sunLongitude(date.getTime());
  const hours = localHours(date);
  const year = yearYang(lon);
  const day = dayYang(hours);
  const lonRadPerHour = (SUN_DEG_PER_DAY / 24) * DEG;
  const rate = 50 * (w * Math.cos(lon * DEG) * lonRadPerHour
    + (1 - w) * (Math.PI / 12) * Math.sin((hours / 12) * Math.PI));
  return { lon, hours, year, day, yang: blend(year, day, w), rate, rising: rate >= 0 };
}

/** 陽の割合を、足して 100 になる整数の組にする。 */
export function split(yang) {
  const y = Math.min(100, Math.max(0, Math.round(yang)));
  return { yin: 100 - y, yang: y };
}

/** いまの状態を表す短い言葉。 */
export function verdict(yang) {
  if (yang >= 90) return '陽が極まる';
  if (yang >= 55) return '陽が優勢';
  if (yang > 45) return '陰陽が拮抗';
  if (yang > 10) return '陰が優勢';
  return '陰が極まる';
}

/**
 * その日のうちで陰陽が入れ替わる時刻（時）。up で陽が上回り、down で陰が上回る。
 * 一日じゅう入れ替わらないとき（w が大きい場合）は null。
 */
export function crossings(lon, w = DEFAULT_YEAR_WEIGHT) {
  if (w >= 1) return null;
  const c = (w * Math.sin(lon * DEG)) / (1 - w);
  if (Math.abs(c) >= 1) return null;
  const up = (Math.acos(c) / Math.PI) * 12;
  return { up, down: 24 - up };
}

/** その日の陽の最小（0時）と最大（12時）。 */
export function dayRange(lon, w = DEFAULT_YEAR_WEIGHT) {
  const year = yearYang(lon);
  return { min: blend(year, 0, w), max: blend(year, 100, w) };
}

/** 黄経から二十四節気の添字（0 = 春分）。 */
export function termIndex(lon) {
  return Math.floor(norm360(lon) / 15) % 24;
}

/** 太陽の黄経が target 度になる瞬間を、ms の近くで求める。 */
function solveLongitude(target, ms) {
  let t = ms;
  for (let i = 0; i < 8; i++) {
    const diff = wrap180(target - sunLongitude(t));
    t += (diff / SUN_DEG_PER_DAY) * DAY_MS;
    if (Math.abs(diff) < 1e-6) break;
  }
  return t;
}

/**
 * いまの節気と次の節気。
 * @param {number} ms
 * @returns {{index:number, name:string, startMs:number, next:{index:number, name:string, ms:number}}}
 */
export function termAt(ms) {
  const lon = sunLongitude(ms);
  const index = termIndex(lon);
  const startMs = solveLongitude(index * 15, ms - ((lon - index * 15) / SUN_DEG_PER_DAY) * DAY_MS);
  const nextIndex = (index + 1) % 24;
  const nextMs = solveLongitude(nextIndex * 15, ms + ((index * 15 + 15 - lon) / SUN_DEG_PER_DAY) * DAY_MS);
  return { index, name: TERMS[index], startMs, next: { index: nextIndex, name: TERMS[nextIndex], ms: nextMs } };
}

/**
 * ある年（現地時刻の 1/1〜12/31）に入る二十四節気を、小寒から冬至まで順に返す。
 * @param {number} year
 * @returns {{index:number, name:string, ms:number}[]}
 */
export function termsOfYear(year) {
  const start = new Date(year, 0, 1).getTime();
  const end = new Date(year + 1, 0, 1).getTime();
  const out = [];
  let t = start;
  for (let i = 0; i < 26; i++) {
    const { next } = termAt(t);
    if (next.ms >= end) break;
    out.push(next);
    t = next.ms + 60000;
  }
  return out;
}

/** 時刻（時）から十二時辰。 */
export function shichenAt(hours) {
  return SHICHEN[Math.floor((((hours + 1) % 24) + 24) % 24 / 2)];
}

/** 黄経から四季。 */
export function seasonAt(lon) {
  return SEASONS[Math.floor(norm360(lon - 315) / 90)];
}

/**
 * 一日を四つに分けた呼び名（『素問』金匱真言論）。
 * 朝〜日中は陽中の陽、日中〜夕は陽中の陰、夕〜夜半は陰中の陰、夜半〜朝は陰中の陽。
 */
export function dayQuarter(hours) {
  const h = ((hours % 24) + 24) % 24;
  if (h < 6) return { name: '陰中の陽', span: '夜半〜朝' };
  if (h < 12) return { name: '陽中の陽', span: '朝〜日中' };
  if (h < 18) return { name: '陽中の陰', span: '日中〜夕' };
  return { name: '陰中の陰', span: '夕〜夜半' };
}

/**
 * 割合 f（0〜1）の太極図の「陽」の輪郭を SVG の path で返す。
 * 上の頭の半径を f×R、下の頭の半径を (1−f)×R にすると、陽の面積がちょうど全体の f になる。
 */
export function taijiPath(f, R) {
  const r1 = Math.min(1, Math.max(0, f)) * R;
  const r2 = R - r1;
  const n = (v) => Number(v.toFixed(3));
  return `M0 ${-R}A${R} ${R} 0 0 0 0 ${R}A${n(r2)} ${n(r2)} 0 0 1 0 ${n(R - 2 * r2)}A${n(r1)} ${n(r1)} 0 0 0 0 ${-R}Z`;
}

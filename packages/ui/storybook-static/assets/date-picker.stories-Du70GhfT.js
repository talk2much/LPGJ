import './Combination-ClsRP5_w.js'
import './_commonjsHelpers-Cpj98o6Y.js'
import { b as ht } from './button-BmWBzknI.js'
import { c as Le } from './createLucideIcon-B2YOiVMc.js'
import { b as zn } from './form-control-DffThJWw.js'
import './index-B-a4IuIt.js'
import './index-Bvak3XBe.js'
import './index-BzdF6lRV.js'
import './index-CPyqUwFc.js'
import './index-CaLkuQvn.js'
import './index-D7IwHnCp.js'
import './index-DK9epJZT.js'
import './index-DVpKUQ5E.js'
import { R as g, r as p } from './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as $ } from './jsx-runtime-Z5uAzocK.js'
import { a as $n, b as Gn, P as Rn } from './popover-D2VCtLwP.js'
import { c as _ } from './utils-DCADjnpI.js'
import { X as Vn } from './x-CGqRDkaV.js'

/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qn = [
    ['path', { d: 'M8 2v4', key: '1cmpym' }],
    ['path', { d: 'M16 2v4', key: '4m81vk' }],
    ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2', key: '1hopcy' }],
    ['path', { d: 'M3 10h18', key: '8toen8' }],
    ['path', { d: 'M8 14h.01', key: '6423bh' }],
    ['path', { d: 'M12 14h.01', key: '1etili' }],
    ['path', { d: 'M16 14h.01', key: '1gbofw' }],
    ['path', { d: 'M8 18h.01', key: 'lrp35t' }],
    ['path', { d: 'M12 18h.01', key: 'mhygvu' }],
    ['path', { d: 'M16 18h.01', key: 'kzsmim' }],
  ],
  Xn = Le('calendar-days', Qn)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Un = [['path', { d: 'm15 18-6-6 6-6', key: '1wnfg3' }]],
  Kn = Le('chevron-left', Un)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zn = [['path', { d: 'm9 18 6-6-6-6', key: 'mthhwq' }]],
  Jn = Le('chevron-right', Zn)
function Ln(e, t, n = 'long') {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', timeZone: e, timeZoneName: n })
    .format(t)
    .split(/\s/g)
    .slice(2)
    .join(' ')
}
const Ve = {},
  De = {}
function se(e, t) {
  try {
    const r = (
      Ve[e] ||
      (Ve[e] = new Intl.DateTimeFormat('en-US', { timeZone: e, timeZoneName: 'longOffset' }).format)
    )(t).split('GMT')[1]
    return r in De ? De[r] : mt(r, r.split(':'))
  } catch {
    if (e in De) return De[e]
    const n = e == null ? void 0 : e.match(er)
    return n ? mt(e, n.slice(1)) : NaN
  }
}
const er = /([+-]\d\d):?(\d\d)?/
function mt(e, t) {
  const n = +(t[0] || 0),
    r = +(t[1] || 0),
    a = +(t[2] || 0) / 60
  return (De[e] = n * 60 + r > 0 ? n * 60 + r + a : n * 60 - r - a)
}
class ne extends Date {
  constructor(...t) {
    ;(super(),
      t.length > 1 && typeof t[t.length - 1] == 'string' && (this.timeZone = t.pop()),
      (this.internal = new Date()),
      isNaN(se(this.timeZone, this))
        ? this.setTime(NaN)
        : t.length
          ? typeof t[0] == 'number' &&
            (t.length === 1 || (t.length === 2 && typeof t[1] != 'number'))
            ? this.setTime(t[0])
            : typeof t[0] == 'string'
              ? this.setTime(+new Date(t[0]))
              : t[0] instanceof Date
                ? this.setTime(+t[0])
                : (this.setTime(+new Date(...t)), Bt(this, t))
          : this.setTime(Date.now()))
  }
  static tz(t, ...n) {
    return n.length ? new ne(...n, t) : new ne(Date.now(), t)
  }
  withTimeZone(t) {
    return new ne(+this, t)
  }
  getTimezoneOffset() {
    const t = -se(this.timeZone, this)
    return t > 0 ? Math.floor(t) : Math.ceil(t)
  }
  setTime(t) {
    return (Date.prototype.setTime.apply(this, arguments), Fe(this), +this)
  }
  [Symbol.for('constructDateFrom')](t) {
    return new ne(+new Date(t), this.timeZone)
  }
}
const yt = /^(get|set)(?!UTC)/
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!yt.test(e)) return
  const t = e.replace(yt, '$1UTC')
  ne.prototype[t] &&
    (e.startsWith('get')
      ? (ne.prototype[e] = function () {
          return this.internal[t]()
        })
      : ((ne.prototype[e] = function () {
          return (Date.prototype[t].apply(this.internal, arguments), tr(this), +this)
        }),
        (ne.prototype[t] = function () {
          return (Date.prototype[t].apply(this, arguments), Fe(this), +this)
        })))
})
function Fe(e) {
  ;(e.internal.setTime(+e),
    e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-se(e.timeZone, e) * 60)))
}
function tr(e) {
  ;(Date.prototype.setFullYear.call(
    e,
    e.internal.getUTCFullYear(),
    e.internal.getUTCMonth(),
    e.internal.getUTCDate(),
  ),
    Date.prototype.setHours.call(
      e,
      e.internal.getUTCHours(),
      e.internal.getUTCMinutes(),
      e.internal.getUTCSeconds(),
      e.internal.getUTCMilliseconds(),
    ),
    Bt(e))
}
function Bt(e, t) {
  const n = Array.isArray(t) ? nr(t) : +e.internal,
    r = se(e.timeZone, e),
    a = r > 0 ? Math.floor(r) : Math.ceil(r),
    o = new Date(+e)
  o.setUTCHours(o.getUTCHours() - 1)
  const s = -new Date(+e).getTimezoneOffset(),
    i = -new Date(+o).getTimezoneOffset(),
    c = s - i
  let u = s
  if (c && s !== a) {
    const F = Date.prototype.getHours.apply(e),
      I = Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours()
    if (F !== I) {
      const z = new Date(+e),
        V = s - a
      V && z.setUTCMinutes(z.getUTCMinutes() + V)
      const j = se(e.timeZone, z)
      ;(j > 0 ? Math.floor(j) : Math.ceil(j)) === a && (u = i)
    }
  }
  const d = u - a
  d && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + d)
  const l = new Date(+e)
  l.setUTCSeconds(0)
  const h = s > 0 ? l.getSeconds() : (l.getSeconds() - 60) % 60,
    m = Math.round(-(se(e.timeZone, e) * 60)) % 60
  ;(m || h) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + m + h)
  const k = se(e.timeZone, e),
    v = k > 0 ? Math.floor(k) : Math.ceil(k),
    C = -new Date(+e).getTimezoneOffset() - v,
    w = v !== a,
    b = C - d,
    S = v - a,
    M = n - v * 60 * 1e3,
    f = S > 0 && gt(e) - n === S * 60 * 1e3 && gt(e, M) !== n
  if (w && b && !f) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + b)
    const F = se(e.timeZone, e),
      I = F > 0 ? Math.floor(F) : Math.ceil(F),
      z = v - I
    z && b < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + z)
  }
  Fe(e)
  const Y = (t ? n : n + m * 1e3) - +e.internal
  Y && Math.abs(Y) < 30 * 60 * 1e3 && (Date.prototype.setTime.call(e, +e + Y), Fe(e))
}
function nr(e) {
  return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3))
}
function gt(e, t) {
  const n = new Date(t ?? +e)
  return (n.setUTCSeconds(n.getUTCSeconds() - Math.round(-se(e.timeZone, n) * 60)), +n)
}
class R extends ne {
  static tz(t, ...n) {
    return n.length ? new R(...n, t) : new R(Date.now(), t)
  }
  toISOString() {
    const [t, n, r] = this.tzComponents(),
      a = `${t}${n}:${r}`
    return this.internal.toISOString().slice(0, -1) + a
  }
  toString() {
    return `${this.toDateString()} ${this.toTimeString()}`
  }
  toDateString() {
    const [t, n, r, a] = this.internal.toUTCString().split(' ')
    return `${t == null ? void 0 : t.slice(0, -1)} ${r} ${n} ${a}`
  }
  toTimeString() {
    const t = this.internal.toUTCString().split(' ')[4],
      [n, r, a] = this.tzComponents()
    return `${t} GMT${n}${r}${a} (${Ln(this.timeZone, this)})`
  }
  toLocaleString(t, n) {
    return Date.prototype.toLocaleString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone,
    })
  }
  toLocaleDateString(t, n) {
    return Date.prototype.toLocaleDateString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone,
    })
  }
  toLocaleTimeString(t, n) {
    return Date.prototype.toLocaleTimeString.call(this, t, {
      ...n,
      timeZone: (n == null ? void 0 : n.timeZone) || this.timeZone,
    })
  }
  tzComponents() {
    const t = this.getTimezoneOffset(),
      n = t > 0 ? '-' : '+',
      r = String(Math.floor(Math.abs(t) / 60)).padStart(2, '0'),
      a = String(Math.abs(t) % 60).padStart(2, '0')
    return [n, r, a]
  }
  withTimeZone(t) {
    return new R(+this, t)
  }
  [Symbol.for('constructDateFrom')](t) {
    return new R(+new Date(t), this.timeZone)
  }
}
const jt = 6048e5,
  rr = 864e5,
  bt = Symbol.for('constructDateFrom')
function G(e, t) {
  return typeof e == 'function'
    ? e(t)
    : e && typeof e == 'object' && bt in e
      ? e[bt](t)
      : e instanceof Date
        ? new e.constructor(t)
        : new Date(t)
}
function B(e, t) {
  return G(t || e, e)
}
function Ht(e, t, n) {
  const r = B(e, n == null ? void 0 : n.in)
  return isNaN(t) ? G(e, NaN) : (t && r.setDate(r.getDate() + t), r)
}
function At(e, t, n) {
  const r = B(e, n == null ? void 0 : n.in)
  if (isNaN(t)) return G(e, NaN)
  if (!t) return r
  const a = r.getDate(),
    o = G(e, r.getTime())
  o.setMonth(r.getMonth() + t + 1, 0)
  const s = o.getDate()
  return a >= s ? o : (r.setFullYear(o.getFullYear(), o.getMonth(), a), r)
}
let ar = {}
function Se() {
  return ar
}
function me(e, t) {
  var i, c, u, d
  const n = Se(),
    r =
      (t == null ? void 0 : t.weekStartsOn) ??
      ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null
        ? void 0
        : c.weekStartsOn) ??
      n.weekStartsOn ??
      ((d = (u = n.locale) == null ? void 0 : u.options) == null ? void 0 : d.weekStartsOn) ??
      0,
    a = B(e, t == null ? void 0 : t.in),
    o = a.getDay(),
    s = (o < r ? 7 : 0) + o - r
  return (a.setDate(a.getDate() - s), a.setHours(0, 0, 0, 0), a)
}
function Oe(e, t) {
  return me(e, { ...t, weekStartsOn: 1 })
}
function qt(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = n.getFullYear(),
    a = G(n, 0)
  ;(a.setFullYear(r + 1, 0, 4), a.setHours(0, 0, 0, 0))
  const o = Oe(a),
    s = G(n, 0)
  ;(s.setFullYear(r, 0, 4), s.setHours(0, 0, 0, 0))
  const i = Oe(s)
  return n.getTime() >= o.getTime() ? r + 1 : n.getTime() >= i.getTime() ? r : r - 1
}
function wt(e) {
  const t = B(e),
    n = new Date(
      Date.UTC(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
        t.getHours(),
        t.getMinutes(),
        t.getSeconds(),
        t.getMilliseconds(),
      ),
    )
  return (n.setUTCFullYear(t.getFullYear()), +e - +n)
}
function ye(e, ...t) {
  const n = G.bind(
    null,
    t.find((r) => typeof r == 'object'),
  )
  return t.map(n)
}
function We(e, t) {
  const n = B(e, t == null ? void 0 : t.in)
  return (n.setHours(0, 0, 0, 0), n)
}
function et(e, t, n) {
  const [r, a] = ye(n == null ? void 0 : n.in, e, t),
    o = We(r),
    s = We(a),
    i = +o - wt(o),
    c = +s - wt(s)
  return Math.round((i - c) / rr)
}
function or(e, t) {
  const n = qt(e, t),
    r = G(e, 0)
  return (r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Oe(r))
}
function sr(e, t, n) {
  return Ht(e, t * 7, n)
}
function ir(e, t, n) {
  return At(e, t * 12, n)
}
function cr(e, t) {
  let n,
    r = t == null ? void 0 : t.in
  return (
    e.forEach((a) => {
      !r && typeof a == 'object' && (r = G.bind(null, a))
      const o = B(a, r)
      ;(!n || n < o || isNaN(+o)) && (n = o)
    }),
    G(r, n || NaN)
  )
}
function ur(e, t) {
  let n,
    r = t == null ? void 0 : t.in
  return (
    e.forEach((a) => {
      !r && typeof a == 'object' && (r = G.bind(null, a))
      const o = B(a, r)
      ;(!n || n > o || isNaN(+o)) && (n = o)
    }),
    G(r, n || NaN)
  )
}
function dr(e, t, n) {
  const [r, a] = ye(n == null ? void 0 : n.in, e, t)
  return +We(r) == +We(a)
}
function zt(e) {
  return (
    e instanceof Date ||
    (typeof e == 'object' && Object.prototype.toString.call(e) === '[object Date]')
  )
}
function fr(e) {
  return !((!zt(e) && typeof e != 'number') || isNaN(+B(e)))
}
function $t(e, t, n) {
  const [r, a] = ye(n == null ? void 0 : n.in, e, t),
    o = r.getFullYear() - a.getFullYear(),
    s = r.getMonth() - a.getMonth()
  return o * 12 + s
}
function lr(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = n.getMonth()
  return (n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n)
}
function Gt(e, t) {
  const [n, r] = ye(e, t.start, t.end)
  return { start: n, end: r }
}
function hr(e, t) {
  const { start: n, end: r } = Gt(t == null ? void 0 : t.in, e)
  let a = +n > +r
  const o = a ? +n : +r,
    s = a ? r : n
  ;(s.setHours(0, 0, 0, 0), s.setDate(1))
  let i = 1
  const c = []
  for (; +s <= o; ) (c.push(G(n, s)), s.setMonth(s.getMonth() + i))
  return a ? c.reverse() : c
}
function mr(e, t) {
  const n = B(e, t == null ? void 0 : t.in)
  return (n.setDate(1), n.setHours(0, 0, 0, 0), n)
}
function yr(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = n.getFullYear()
  return (n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n)
}
function Rt(e, t) {
  const n = B(e, t == null ? void 0 : t.in)
  return (n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n)
}
function gr(e, t) {
  const { start: n, end: r } = Gt(t == null ? void 0 : t.in, e)
  let a = +n > +r
  const o = a ? +n : +r,
    s = a ? r : n
  ;(s.setHours(0, 0, 0, 0), s.setMonth(0, 1))
  let i = 1
  const c = []
  for (; +s <= o; ) (c.push(G(n, s)), s.setFullYear(s.getFullYear() + i))
  return a ? c.reverse() : c
}
function Vt(e, t) {
  var i, c, u, d
  const n = Se(),
    r =
      (t == null ? void 0 : t.weekStartsOn) ??
      ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null
        ? void 0
        : c.weekStartsOn) ??
      n.weekStartsOn ??
      ((d = (u = n.locale) == null ? void 0 : u.options) == null ? void 0 : d.weekStartsOn) ??
      0,
    a = B(e, t == null ? void 0 : t.in),
    o = a.getDay(),
    s = (o < r ? -7 : 0) + 6 - (o - r)
  return (a.setDate(a.getDate() + s), a.setHours(23, 59, 59, 999), a)
}
function br(e, t) {
  return Vt(e, { ...t, weekStartsOn: 1 })
}
const wr = {
    lessThanXSeconds: { one: 'less than a second', other: 'less than {{count}} seconds' },
    xSeconds: { one: '1 second', other: '{{count}} seconds' },
    halfAMinute: 'half a minute',
    lessThanXMinutes: { one: 'less than a minute', other: 'less than {{count}} minutes' },
    xMinutes: { one: '1 minute', other: '{{count}} minutes' },
    aboutXHours: { one: 'about 1 hour', other: 'about {{count}} hours' },
    xHours: { one: '1 hour', other: '{{count}} hours' },
    xDays: { one: '1 day', other: '{{count}} days' },
    aboutXWeeks: { one: 'about 1 week', other: 'about {{count}} weeks' },
    xWeeks: { one: '1 week', other: '{{count}} weeks' },
    aboutXMonths: { one: 'about 1 month', other: 'about {{count}} months' },
    xMonths: { one: '1 month', other: '{{count}} months' },
    aboutXYears: { one: 'about 1 year', other: 'about {{count}} years' },
    xYears: { one: '1 year', other: '{{count}} years' },
    overXYears: { one: 'over 1 year', other: 'over {{count}} years' },
    almostXYears: { one: 'almost 1 year', other: 'almost {{count}} years' },
  },
  Mr = (e, t, n) => {
    let r
    const a = wr[e]
    return (
      typeof a == 'string'
        ? (r = a)
        : t === 1
          ? (r = a.one)
          : (r = a.other.replace('{{count}}', t.toString())),
      n != null && n.addSuffix ? (n.comparison && n.comparison > 0 ? 'in ' + r : r + ' ago') : r
    )
  }
function Qe(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth
    return e.formats[n] || e.formats[e.defaultWidth]
  }
}
const kr = {
    full: 'EEEE, MMMM do, y',
    long: 'MMMM do, y',
    medium: 'MMM d, y',
    short: 'MM/dd/yyyy',
  },
  Dr = { full: 'h:mm:ss a zzzz', long: 'h:mm:ss a z', medium: 'h:mm:ss a', short: 'h:mm a' },
  vr = {
    full: "{{date}} 'at' {{time}}",
    long: "{{date}} 'at' {{time}}",
    medium: '{{date}}, {{time}}',
    short: '{{date}}, {{time}}',
  },
  Or = {
    date: Qe({ formats: kr, defaultWidth: 'full' }),
    time: Qe({ formats: Dr, defaultWidth: 'full' }),
    dateTime: Qe({ formats: vr, defaultWidth: 'full' }),
  },
  Wr = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: 'P',
  },
  Sr = (e, t, n, r) => Wr[e]
function Me(e) {
  return (t, n) => {
    const r = n != null && n.context ? String(n.context) : 'standalone'
    let a
    if (r === 'formatting' && e.formattingValues) {
      const s = e.defaultFormattingWidth || e.defaultWidth,
        i = n != null && n.width ? String(n.width) : s
      a = e.formattingValues[i] || e.formattingValues[s]
    } else {
      const s = e.defaultWidth,
        i = n != null && n.width ? String(n.width) : e.defaultWidth
      a = e.values[i] || e.values[s]
    }
    const o = e.argumentCallback ? e.argumentCallback(t) : t
    return a[o]
  }
}
const Nr = {
    narrow: ['B', 'A'],
    abbreviated: ['BC', 'AD'],
    wide: ['Before Christ', 'Anno Domini'],
  },
  Cr = {
    narrow: ['1', '2', '3', '4'],
    abbreviated: ['Q1', 'Q2', 'Q3', 'Q4'],
    wide: ['1st quarter', '2nd quarter', '3rd quarter', '4th quarter'],
  },
  xr = {
    narrow: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
    abbreviated: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    wide: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  pr = {
    narrow: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    short: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    abbreviated: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    wide: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
  Tr = {
    narrow: {
      am: 'a',
      pm: 'p',
      midnight: 'mi',
      noon: 'n',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
    abbreviated: {
      am: 'AM',
      pm: 'PM',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
    wide: {
      am: 'a.m.',
      pm: 'p.m.',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
  },
  Yr = {
    narrow: {
      am: 'a',
      pm: 'p',
      midnight: 'mi',
      noon: 'n',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
    abbreviated: {
      am: 'AM',
      pm: 'PM',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
    wide: {
      am: 'a.m.',
      pm: 'p.m.',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
  },
  Pr = (e, t) => {
    const n = Number(e),
      r = n % 100
    if (r > 20 || r < 10)
      switch (r % 10) {
        case 1:
          return n + 'st'
        case 2:
          return n + 'nd'
        case 3:
          return n + 'rd'
      }
    return n + 'th'
  },
  _r = {
    ordinalNumber: Pr,
    era: Me({ values: Nr, defaultWidth: 'wide' }),
    quarter: Me({ values: Cr, defaultWidth: 'wide', argumentCallback: (e) => e - 1 }),
    month: Me({ values: xr, defaultWidth: 'wide' }),
    day: Me({ values: pr, defaultWidth: 'wide' }),
    dayPeriod: Me({
      values: Tr,
      defaultWidth: 'wide',
      formattingValues: Yr,
      defaultFormattingWidth: 'wide',
    }),
  }
function ke(e) {
  return (t, n = {}) => {
    const r = n.width,
      a = (r && e.matchPatterns[r]) || e.matchPatterns[e.defaultMatchWidth],
      o = t.match(a)
    if (!o) return null
    const s = o[0],
      i = (r && e.parsePatterns[r]) || e.parsePatterns[e.defaultParseWidth],
      c = Array.isArray(i) ? Fr(i, (l) => l.test(s)) : Er(i, (l) => l.test(s))
    let u
    ;((u = e.valueCallback ? e.valueCallback(c) : c),
      (u = n.valueCallback ? n.valueCallback(u) : u))
    const d = t.slice(s.length)
    return { value: u, rest: d }
  }
}
function Er(e, t) {
  for (const n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n
}
function Fr(e, t) {
  for (let n = 0; n < e.length; n++) if (t(e[n])) return n
}
function Ir(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern)
    if (!r) return null
    const a = r[0],
      o = t.match(e.parsePattern)
    if (!o) return null
    let s = e.valueCallback ? e.valueCallback(o[0]) : o[0]
    s = n.valueCallback ? n.valueCallback(s) : s
    const i = t.slice(a.length)
    return { value: s, rest: i }
  }
}
const Br = /^(\d+)(th|st|nd|rd)?/i,
  jr = /\d+/i,
  Hr = {
    narrow: /^(b|a)/i,
    abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
    wide: /^(before christ|before common era|anno domini|common era)/i,
  },
  Ar = { any: [/^b/i, /^(a|c)/i] },
  qr = { narrow: /^[1234]/i, abbreviated: /^q[1234]/i, wide: /^[1234](th|st|nd|rd)? quarter/i },
  zr = { any: [/1/i, /2/i, /3/i, /4/i] },
  $r = {
    narrow: /^[jfmasond]/i,
    abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
  },
  Gr = {
    narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
    any: [
      /^ja/i,
      /^f/i,
      /^mar/i,
      /^ap/i,
      /^may/i,
      /^jun/i,
      /^jul/i,
      /^au/i,
      /^s/i,
      /^o/i,
      /^n/i,
      /^d/i,
    ],
  },
  Rr = {
    narrow: /^[smtwf]/i,
    short: /^(su|mo|tu|we|th|fr|sa)/i,
    abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
    wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
  },
  Vr = {
    narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
    any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
  },
  Qr = {
    narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
    any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
  },
  Xr = {
    any: {
      am: /^a/i,
      pm: /^p/i,
      midnight: /^mi/i,
      noon: /^no/i,
      morning: /morning/i,
      afternoon: /afternoon/i,
      evening: /evening/i,
      night: /night/i,
    },
  },
  Ur = {
    ordinalNumber: Ir({
      matchPattern: Br,
      parsePattern: jr,
      valueCallback: (e) => parseInt(e, 10),
    }),
    era: ke({
      matchPatterns: Hr,
      defaultMatchWidth: 'wide',
      parsePatterns: Ar,
      defaultParseWidth: 'any',
    }),
    quarter: ke({
      matchPatterns: qr,
      defaultMatchWidth: 'wide',
      parsePatterns: zr,
      defaultParseWidth: 'any',
      valueCallback: (e) => e + 1,
    }),
    month: ke({
      matchPatterns: $r,
      defaultMatchWidth: 'wide',
      parsePatterns: Gr,
      defaultParseWidth: 'any',
    }),
    day: ke({
      matchPatterns: Rr,
      defaultMatchWidth: 'wide',
      parsePatterns: Vr,
      defaultParseWidth: 'any',
    }),
    dayPeriod: ke({
      matchPatterns: Qr,
      defaultMatchWidth: 'any',
      parsePatterns: Xr,
      defaultParseWidth: 'any',
    }),
  },
  he = {
    code: 'en-US',
    formatDistance: Mr,
    formatLong: Or,
    formatRelative: Sr,
    localize: _r,
    match: Ur,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
  }
function Kr(e, t) {
  const n = B(e, t == null ? void 0 : t.in)
  return et(n, Rt(n)) + 1
}
function tt(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = +Oe(n) - +or(n)
  return Math.round(r / jt) + 1
}
function Qt(e, t) {
  var d, l, h, m
  const n = B(e, t == null ? void 0 : t.in),
    r = n.getFullYear(),
    a = Se(),
    o =
      (t == null ? void 0 : t.firstWeekContainsDate) ??
      ((l = (d = t == null ? void 0 : t.locale) == null ? void 0 : d.options) == null
        ? void 0
        : l.firstWeekContainsDate) ??
      a.firstWeekContainsDate ??
      ((m = (h = a.locale) == null ? void 0 : h.options) == null
        ? void 0
        : m.firstWeekContainsDate) ??
      1,
    s = G((t == null ? void 0 : t.in) || e, 0)
  ;(s.setFullYear(r + 1, 0, o), s.setHours(0, 0, 0, 0))
  const i = me(s, t),
    c = G((t == null ? void 0 : t.in) || e, 0)
  ;(c.setFullYear(r, 0, o), c.setHours(0, 0, 0, 0))
  const u = me(c, t)
  return +n >= +i ? r + 1 : +n >= +u ? r : r - 1
}
function Zr(e, t) {
  var i, c, u, d
  const n = Se(),
    r =
      (t == null ? void 0 : t.firstWeekContainsDate) ??
      ((c = (i = t == null ? void 0 : t.locale) == null ? void 0 : i.options) == null
        ? void 0
        : c.firstWeekContainsDate) ??
      n.firstWeekContainsDate ??
      ((d = (u = n.locale) == null ? void 0 : u.options) == null
        ? void 0
        : d.firstWeekContainsDate) ??
      1,
    a = Qt(e, t),
    o = G((t == null ? void 0 : t.in) || e, 0)
  return (o.setFullYear(a, 0, r), o.setHours(0, 0, 0, 0), me(o, t))
}
function nt(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = +me(n, t) - +Zr(n, t)
  return Math.round(r / jt) + 1
}
function E(e, t) {
  const n = e < 0 ? '-' : '',
    r = Math.abs(e).toString().padStart(t, '0')
  return n + r
}
const ue = {
    y(e, t) {
      const n = e.getFullYear(),
        r = n > 0 ? n : 1 - n
      return E(t === 'yy' ? r % 100 : r, t.length)
    },
    M(e, t) {
      const n = e.getMonth()
      return t === 'M' ? String(n + 1) : E(n + 1, 2)
    },
    d(e, t) {
      return E(e.getDate(), t.length)
    },
    a(e, t) {
      const n = e.getHours() / 12 >= 1 ? 'pm' : 'am'
      switch (t) {
        case 'a':
        case 'aa':
          return n.toUpperCase()
        case 'aaa':
          return n
        case 'aaaaa':
          return n[0]
        case 'aaaa':
        default:
          return n === 'am' ? 'a.m.' : 'p.m.'
      }
    },
    h(e, t) {
      return E(e.getHours() % 12 || 12, t.length)
    },
    H(e, t) {
      return E(e.getHours(), t.length)
    },
    m(e, t) {
      return E(e.getMinutes(), t.length)
    },
    s(e, t) {
      return E(e.getSeconds(), t.length)
    },
    S(e, t) {
      const n = t.length,
        r = e.getMilliseconds(),
        a = Math.trunc(r * Math.pow(10, n - 3))
      return E(a, t.length)
    },
  },
  fe = {
    midnight: 'midnight',
    noon: 'noon',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night',
  },
  Mt = {
    G: function (e, t, n) {
      const r = e.getFullYear() > 0 ? 1 : 0
      switch (t) {
        case 'G':
        case 'GG':
        case 'GGG':
          return n.era(r, { width: 'abbreviated' })
        case 'GGGGG':
          return n.era(r, { width: 'narrow' })
        case 'GGGG':
        default:
          return n.era(r, { width: 'wide' })
      }
    },
    y: function (e, t, n) {
      if (t === 'yo') {
        const r = e.getFullYear(),
          a = r > 0 ? r : 1 - r
        return n.ordinalNumber(a, { unit: 'year' })
      }
      return ue.y(e, t)
    },
    Y: function (e, t, n, r) {
      const a = Qt(e, r),
        o = a > 0 ? a : 1 - a
      if (t === 'YY') {
        const s = o % 100
        return E(s, 2)
      }
      return t === 'Yo' ? n.ordinalNumber(o, { unit: 'year' }) : E(o, t.length)
    },
    R: function (e, t) {
      const n = qt(e)
      return E(n, t.length)
    },
    u: function (e, t) {
      const n = e.getFullYear()
      return E(n, t.length)
    },
    Q: function (e, t, n) {
      const r = Math.ceil((e.getMonth() + 1) / 3)
      switch (t) {
        case 'Q':
          return String(r)
        case 'QQ':
          return E(r, 2)
        case 'Qo':
          return n.ordinalNumber(r, { unit: 'quarter' })
        case 'QQQ':
          return n.quarter(r, { width: 'abbreviated', context: 'formatting' })
        case 'QQQQQ':
          return n.quarter(r, { width: 'narrow', context: 'formatting' })
        case 'QQQQ':
        default:
          return n.quarter(r, { width: 'wide', context: 'formatting' })
      }
    },
    q: function (e, t, n) {
      const r = Math.ceil((e.getMonth() + 1) / 3)
      switch (t) {
        case 'q':
          return String(r)
        case 'qq':
          return E(r, 2)
        case 'qo':
          return n.ordinalNumber(r, { unit: 'quarter' })
        case 'qqq':
          return n.quarter(r, { width: 'abbreviated', context: 'standalone' })
        case 'qqqqq':
          return n.quarter(r, { width: 'narrow', context: 'standalone' })
        case 'qqqq':
        default:
          return n.quarter(r, { width: 'wide', context: 'standalone' })
      }
    },
    M: function (e, t, n) {
      const r = e.getMonth()
      switch (t) {
        case 'M':
        case 'MM':
          return ue.M(e, t)
        case 'Mo':
          return n.ordinalNumber(r + 1, { unit: 'month' })
        case 'MMM':
          return n.month(r, { width: 'abbreviated', context: 'formatting' })
        case 'MMMMM':
          return n.month(r, { width: 'narrow', context: 'formatting' })
        case 'MMMM':
        default:
          return n.month(r, { width: 'wide', context: 'formatting' })
      }
    },
    L: function (e, t, n) {
      const r = e.getMonth()
      switch (t) {
        case 'L':
          return String(r + 1)
        case 'LL':
          return E(r + 1, 2)
        case 'Lo':
          return n.ordinalNumber(r + 1, { unit: 'month' })
        case 'LLL':
          return n.month(r, { width: 'abbreviated', context: 'standalone' })
        case 'LLLLL':
          return n.month(r, { width: 'narrow', context: 'standalone' })
        case 'LLLL':
        default:
          return n.month(r, { width: 'wide', context: 'standalone' })
      }
    },
    w: function (e, t, n, r) {
      const a = nt(e, r)
      return t === 'wo' ? n.ordinalNumber(a, { unit: 'week' }) : E(a, t.length)
    },
    I: function (e, t, n) {
      const r = tt(e)
      return t === 'Io' ? n.ordinalNumber(r, { unit: 'week' }) : E(r, t.length)
    },
    d: function (e, t, n) {
      return t === 'do' ? n.ordinalNumber(e.getDate(), { unit: 'date' }) : ue.d(e, t)
    },
    D: function (e, t, n) {
      const r = Kr(e)
      return t === 'Do' ? n.ordinalNumber(r, { unit: 'dayOfYear' }) : E(r, t.length)
    },
    E: function (e, t, n) {
      const r = e.getDay()
      switch (t) {
        case 'E':
        case 'EE':
        case 'EEE':
          return n.day(r, { width: 'abbreviated', context: 'formatting' })
        case 'EEEEE':
          return n.day(r, { width: 'narrow', context: 'formatting' })
        case 'EEEEEE':
          return n.day(r, { width: 'short', context: 'formatting' })
        case 'EEEE':
        default:
          return n.day(r, { width: 'wide', context: 'formatting' })
      }
    },
    e: function (e, t, n, r) {
      const a = e.getDay(),
        o = (a - r.weekStartsOn + 8) % 7 || 7
      switch (t) {
        case 'e':
          return String(o)
        case 'ee':
          return E(o, 2)
        case 'eo':
          return n.ordinalNumber(o, { unit: 'day' })
        case 'eee':
          return n.day(a, { width: 'abbreviated', context: 'formatting' })
        case 'eeeee':
          return n.day(a, { width: 'narrow', context: 'formatting' })
        case 'eeeeee':
          return n.day(a, { width: 'short', context: 'formatting' })
        case 'eeee':
        default:
          return n.day(a, { width: 'wide', context: 'formatting' })
      }
    },
    c: function (e, t, n, r) {
      const a = e.getDay(),
        o = (a - r.weekStartsOn + 8) % 7 || 7
      switch (t) {
        case 'c':
          return String(o)
        case 'cc':
          return E(o, t.length)
        case 'co':
          return n.ordinalNumber(o, { unit: 'day' })
        case 'ccc':
          return n.day(a, { width: 'abbreviated', context: 'standalone' })
        case 'ccccc':
          return n.day(a, { width: 'narrow', context: 'standalone' })
        case 'cccccc':
          return n.day(a, { width: 'short', context: 'standalone' })
        case 'cccc':
        default:
          return n.day(a, { width: 'wide', context: 'standalone' })
      }
    },
    i: function (e, t, n) {
      const r = e.getDay(),
        a = r === 0 ? 7 : r
      switch (t) {
        case 'i':
          return String(a)
        case 'ii':
          return E(a, t.length)
        case 'io':
          return n.ordinalNumber(a, { unit: 'day' })
        case 'iii':
          return n.day(r, { width: 'abbreviated', context: 'formatting' })
        case 'iiiii':
          return n.day(r, { width: 'narrow', context: 'formatting' })
        case 'iiiiii':
          return n.day(r, { width: 'short', context: 'formatting' })
        case 'iiii':
        default:
          return n.day(r, { width: 'wide', context: 'formatting' })
      }
    },
    a: function (e, t, n) {
      const a = e.getHours() / 12 >= 1 ? 'pm' : 'am'
      switch (t) {
        case 'a':
        case 'aa':
          return n.dayPeriod(a, { width: 'abbreviated', context: 'formatting' })
        case 'aaa':
          return n.dayPeriod(a, { width: 'abbreviated', context: 'formatting' }).toLowerCase()
        case 'aaaaa':
          return n.dayPeriod(a, { width: 'narrow', context: 'formatting' })
        case 'aaaa':
        default:
          return n.dayPeriod(a, { width: 'wide', context: 'formatting' })
      }
    },
    b: function (e, t, n) {
      const r = e.getHours()
      let a
      switch (
        (r === 12 ? (a = fe.noon) : r === 0 ? (a = fe.midnight) : (a = r / 12 >= 1 ? 'pm' : 'am'),
        t)
      ) {
        case 'b':
        case 'bb':
          return n.dayPeriod(a, { width: 'abbreviated', context: 'formatting' })
        case 'bbb':
          return n.dayPeriod(a, { width: 'abbreviated', context: 'formatting' }).toLowerCase()
        case 'bbbbb':
          return n.dayPeriod(a, { width: 'narrow', context: 'formatting' })
        case 'bbbb':
        default:
          return n.dayPeriod(a, { width: 'wide', context: 'formatting' })
      }
    },
    B: function (e, t, n) {
      const r = e.getHours()
      let a
      switch (
        (r >= 17
          ? (a = fe.evening)
          : r >= 12
            ? (a = fe.afternoon)
            : r >= 4
              ? (a = fe.morning)
              : (a = fe.night),
        t)
      ) {
        case 'B':
        case 'BB':
        case 'BBB':
          return n.dayPeriod(a, { width: 'abbreviated', context: 'formatting' })
        case 'BBBBB':
          return n.dayPeriod(a, { width: 'narrow', context: 'formatting' })
        case 'BBBB':
        default:
          return n.dayPeriod(a, { width: 'wide', context: 'formatting' })
      }
    },
    h: function (e, t, n) {
      if (t === 'ho') {
        let r = e.getHours() % 12
        return (r === 0 && (r = 12), n.ordinalNumber(r, { unit: 'hour' }))
      }
      return ue.h(e, t)
    },
    H: function (e, t, n) {
      return t === 'Ho' ? n.ordinalNumber(e.getHours(), { unit: 'hour' }) : ue.H(e, t)
    },
    K: function (e, t, n) {
      const r = e.getHours() % 12
      return t === 'Ko' ? n.ordinalNumber(r, { unit: 'hour' }) : E(r, t.length)
    },
    k: function (e, t, n) {
      let r = e.getHours()
      return (
        r === 0 && (r = 24),
        t === 'ko' ? n.ordinalNumber(r, { unit: 'hour' }) : E(r, t.length)
      )
    },
    m: function (e, t, n) {
      return t === 'mo' ? n.ordinalNumber(e.getMinutes(), { unit: 'minute' }) : ue.m(e, t)
    },
    s: function (e, t, n) {
      return t === 'so' ? n.ordinalNumber(e.getSeconds(), { unit: 'second' }) : ue.s(e, t)
    },
    S: function (e, t) {
      return ue.S(e, t)
    },
    X: function (e, t, n) {
      const r = e.getTimezoneOffset()
      if (r === 0) return 'Z'
      switch (t) {
        case 'X':
          return Dt(r)
        case 'XXXX':
        case 'XX':
          return de(r)
        case 'XXXXX':
        case 'XXX':
        default:
          return de(r, ':')
      }
    },
    x: function (e, t, n) {
      const r = e.getTimezoneOffset()
      switch (t) {
        case 'x':
          return Dt(r)
        case 'xxxx':
        case 'xx':
          return de(r)
        case 'xxxxx':
        case 'xxx':
        default:
          return de(r, ':')
      }
    },
    O: function (e, t, n) {
      const r = e.getTimezoneOffset()
      switch (t) {
        case 'O':
        case 'OO':
        case 'OOO':
          return 'GMT' + kt(r, ':')
        case 'OOOO':
        default:
          return 'GMT' + de(r, ':')
      }
    },
    z: function (e, t, n) {
      const r = e.getTimezoneOffset()
      switch (t) {
        case 'z':
        case 'zz':
        case 'zzz':
          return 'GMT' + kt(r, ':')
        case 'zzzz':
        default:
          return 'GMT' + de(r, ':')
      }
    },
    t: function (e, t, n) {
      const r = Math.trunc(+e / 1e3)
      return E(r, t.length)
    },
    T: function (e, t, n) {
      return E(+e, t.length)
    },
  }
function kt(e, t = '') {
  const n = e > 0 ? '-' : '+',
    r = Math.abs(e),
    a = Math.trunc(r / 60),
    o = r % 60
  return o === 0 ? n + String(a) : n + String(a) + t + E(o, 2)
}
function Dt(e, t) {
  return e % 60 === 0 ? (e > 0 ? '-' : '+') + E(Math.abs(e) / 60, 2) : de(e, t)
}
function de(e, t = '') {
  const n = e > 0 ? '-' : '+',
    r = Math.abs(e),
    a = E(Math.trunc(r / 60), 2),
    o = E(r % 60, 2)
  return n + a + t + o
}
const vt = (e, t) => {
    switch (e) {
      case 'P':
        return t.date({ width: 'short' })
      case 'PP':
        return t.date({ width: 'medium' })
      case 'PPP':
        return t.date({ width: 'long' })
      case 'PPPP':
      default:
        return t.date({ width: 'full' })
    }
  },
  Xt = (e, t) => {
    switch (e) {
      case 'p':
        return t.time({ width: 'short' })
      case 'pp':
        return t.time({ width: 'medium' })
      case 'ppp':
        return t.time({ width: 'long' })
      case 'pppp':
      default:
        return t.time({ width: 'full' })
    }
  },
  Jr = (e, t) => {
    const n = e.match(/(P+)(p+)?/) || [],
      r = n[1],
      a = n[2]
    if (!a) return vt(e, t)
    let o
    switch (r) {
      case 'P':
        o = t.dateTime({ width: 'short' })
        break
      case 'PP':
        o = t.dateTime({ width: 'medium' })
        break
      case 'PPP':
        o = t.dateTime({ width: 'long' })
        break
      case 'PPPP':
      default:
        o = t.dateTime({ width: 'full' })
        break
    }
    return o.replace('{{date}}', vt(r, t)).replace('{{time}}', Xt(a, t))
  },
  Lr = { p: Xt, P: Jr },
  ea = /^D+$/,
  ta = /^Y+$/,
  na = ['D', 'DD', 'YY', 'YYYY']
function ra(e) {
  return ea.test(e)
}
function aa(e) {
  return ta.test(e)
}
function oa(e, t, n) {
  const r = sa(e, t, n)
  if ((console.warn(r), na.includes(e))) throw new RangeError(r)
}
function sa(e, t, n) {
  const r = e[0] === 'Y' ? 'years' : 'days of the month'
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`
}
const ia = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  ca = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  ua = /^'([^]*?)'?$/,
  da = /''/g,
  fa = /[a-zA-Z]/
function ve(e, t, n) {
  var d, l, h, m, k, v, D, C
  const r = Se(),
    a = (n == null ? void 0 : n.locale) ?? r.locale ?? he,
    o =
      (n == null ? void 0 : n.firstWeekContainsDate) ??
      ((l = (d = n == null ? void 0 : n.locale) == null ? void 0 : d.options) == null
        ? void 0
        : l.firstWeekContainsDate) ??
      r.firstWeekContainsDate ??
      ((m = (h = r.locale) == null ? void 0 : h.options) == null
        ? void 0
        : m.firstWeekContainsDate) ??
      1,
    s =
      (n == null ? void 0 : n.weekStartsOn) ??
      ((v = (k = n == null ? void 0 : n.locale) == null ? void 0 : k.options) == null
        ? void 0
        : v.weekStartsOn) ??
      r.weekStartsOn ??
      ((C = (D = r.locale) == null ? void 0 : D.options) == null ? void 0 : C.weekStartsOn) ??
      0,
    i = B(e, n == null ? void 0 : n.in)
  if (!fr(i)) throw new RangeError('Invalid time value')
  let c = t
    .match(ca)
    .map((w) => {
      const b = w[0]
      if (b === 'p' || b === 'P') {
        const S = Lr[b]
        return S(w, a.formatLong)
      }
      return w
    })
    .join('')
    .match(ia)
    .map((w) => {
      if (w === "''") return { isToken: !1, value: "'" }
      const b = w[0]
      if (b === "'") return { isToken: !1, value: la(w) }
      if (Mt[b]) return { isToken: !0, value: w }
      if (b.match(fa))
        throw new RangeError(
          'Format string contains an unescaped latin alphabet character `' + b + '`',
        )
      return { isToken: !1, value: w }
    })
  a.localize.preprocessor && (c = a.localize.preprocessor(i, c))
  const u = { firstWeekContainsDate: o, weekStartsOn: s, locale: a }
  return c
    .map((w) => {
      if (!w.isToken) return w.value
      const b = w.value
      ;((!(n != null && n.useAdditionalWeekYearTokens) && aa(b)) ||
        (!(n != null && n.useAdditionalDayOfYearTokens) && ra(b))) &&
        oa(b, t, String(e))
      const S = Mt[b[0]]
      return S(i, b, a.localize, u)
    })
    .join('')
}
function la(e) {
  const t = e.match(ua)
  return t ? t[1].replace(da, "'") : e
}
function ha(e, t) {
  const n = B(e, t == null ? void 0 : t.in),
    r = n.getFullYear(),
    a = n.getMonth(),
    o = G(n, 0)
  return (o.setFullYear(r, a + 1, 0), o.setHours(0, 0, 0, 0), o.getDate())
}
function ma(e, t) {
  return B(e, t == null ? void 0 : t.in).getMonth()
}
function ya(e, t) {
  return B(e, t == null ? void 0 : t.in).getFullYear()
}
function ga(e, t) {
  return +B(e) > +B(t)
}
function ba(e, t) {
  return +B(e) < +B(t)
}
function wa(e, t, n) {
  const [r, a] = ye(n == null ? void 0 : n.in, e, t)
  return r.getFullYear() === a.getFullYear() && r.getMonth() === a.getMonth()
}
function Ma(e, t, n) {
  const [r, a] = ye(n == null ? void 0 : n.in, e, t)
  return r.getFullYear() === a.getFullYear()
}
function ka(e, t, n) {
  const r = B(e, n == null ? void 0 : n.in),
    a = r.getFullYear(),
    o = r.getDate(),
    s = G(e, 0)
  ;(s.setFullYear(a, t, 15), s.setHours(0, 0, 0, 0))
  const i = ha(s)
  return (r.setMonth(t, Math.min(o, i)), r)
}
function Da(e, t, n) {
  const r = B(e, n == null ? void 0 : n.in)
  return isNaN(+r) ? G(e, NaN) : (r.setFullYear(t), r)
}
const Ot = 5,
  va = 4
function Oa(e, t) {
  const n = t.startOfMonth(e),
    r = n.getDay() > 0 ? n.getDay() : 7,
    a = t.addDays(e, -r + 1),
    o = t.addDays(a, Ot * 7 - 1)
  return t.getMonth(e) === t.getMonth(o) ? Ot : va
}
function Ut(e, t) {
  const n = t.startOfMonth(e),
    r = n.getDay()
  return r === 1 ? n : r === 0 ? t.addDays(n, -1 * 6) : t.addDays(n, -1 * (r - 1))
}
function Wa(e, t) {
  const n = Ut(e, t),
    r = Oa(e, t)
  return t.addDays(n, r * 7 - 1)
}
const Kt = {
  ...he,
  labels: {
    labelDayButton: (e, t, n, r) => {
      let a
      r && typeof r.format == 'function'
        ? (a = r.format.bind(r))
        : (a = (s, i) => ve(s, i, { locale: he, ...n }))
      let o = a(e, 'PPPP')
      return (t.today && (o = `Today, ${o}`), t.selected && (o = `${o}, selected`), o)
    },
    labelMonthDropdown: 'Choose the Month',
    labelNext: 'Go to the Next Month',
    labelPrevious: 'Go to the Previous Month',
    labelWeekNumber: (e) => `Week ${e}`,
    labelYearDropdown: 'Choose the Year',
    labelGrid: (e, t, n) => {
      let r
      return (
        n && typeof n.format == 'function'
          ? (r = n.format.bind(n))
          : (r = (a, o) => ve(a, o, { locale: he, ...t })),
        r(e, 'LLLL yyyy')
      )
    },
    labelGridcell: (e, t, n, r) => {
      let a
      r && typeof r.format == 'function'
        ? (a = r.format.bind(r))
        : (a = (s, i) => ve(s, i, { locale: he, ...n }))
      let o = a(e, 'PPPP')
      return (t != null && t.today && (o = `Today, ${o}`), o)
    },
    labelNav: 'Navigation bar',
    labelWeekNumberHeader: 'Week Number',
    labelWeekday: (e, t, n) => {
      let r
      return (
        n && typeof n.format == 'function'
          ? (r = n.format.bind(n))
          : (r = (a, o) => ve(a, o, { locale: he, ...t })),
        r(e, 'cccc')
      )
    },
  },
}
class X {
  constructor(t, n) {
    ;((this.today = () => {
      var a
      if ((a = this.overrides) != null && a.today) return this.overrides.today()
      if (this.options.timeZone) return R.tz(this.options.timeZone)
      const r = this.options.Date ?? Date
      return new r()
    }),
      (this.newDate = (r, a, o) => {
        var s
        return (s = this.overrides) != null && s.newDate
          ? this.overrides.newDate(r, a, o)
          : this.options.timeZone
            ? new R(r, a, o, this.options.timeZone)
            : new Date(r, a, o)
      }),
      (this.addDays = (r, a) => {
        var o
        return (o = this.overrides) != null && o.addDays ? this.overrides.addDays(r, a) : Ht(r, a)
      }),
      (this.addMonths = (r, a) => {
        var o
        return (o = this.overrides) != null && o.addMonths
          ? this.overrides.addMonths(r, a)
          : At(r, a)
      }),
      (this.addWeeks = (r, a) => {
        var o
        return (o = this.overrides) != null && o.addWeeks ? this.overrides.addWeeks(r, a) : sr(r, a)
      }),
      (this.addYears = (r, a) => {
        var o
        return (o = this.overrides) != null && o.addYears ? this.overrides.addYears(r, a) : ir(r, a)
      }),
      (this.differenceInCalendarDays = (r, a) => {
        var o
        return (o = this.overrides) != null && o.differenceInCalendarDays
          ? this.overrides.differenceInCalendarDays(r, a)
          : et(r, a)
      }),
      (this.differenceInCalendarMonths = (r, a) => {
        var o
        return (o = this.overrides) != null && o.differenceInCalendarMonths
          ? this.overrides.differenceInCalendarMonths(r, a)
          : $t(r, a)
      }),
      (this.eachMonthOfInterval = (r) => {
        var a
        return (a = this.overrides) != null && a.eachMonthOfInterval
          ? this.overrides.eachMonthOfInterval(r)
          : hr(r)
      }),
      (this.eachYearOfInterval = (r) => {
        var i
        const a =
            (i = this.overrides) != null && i.eachYearOfInterval
              ? this.overrides.eachYearOfInterval(r)
              : gr(r),
          o = new Set(a.map((c) => this.getYear(c)))
        if (o.size === a.length) return a
        const s = []
        return (
          o.forEach((c) => {
            s.push(new Date(c, 0, 1))
          }),
          s
        )
      }),
      (this.endOfBroadcastWeek = (r) => {
        var a
        return (a = this.overrides) != null && a.endOfBroadcastWeek
          ? this.overrides.endOfBroadcastWeek(r)
          : Wa(r, this)
      }),
      (this.endOfISOWeek = (r) => {
        var a
        return (a = this.overrides) != null && a.endOfISOWeek
          ? this.overrides.endOfISOWeek(r)
          : br(r)
      }),
      (this.endOfMonth = (r) => {
        var a
        return (a = this.overrides) != null && a.endOfMonth ? this.overrides.endOfMonth(r) : lr(r)
      }),
      (this.endOfWeek = (r, a) => {
        var o
        return (o = this.overrides) != null && o.endOfWeek
          ? this.overrides.endOfWeek(r, a)
          : Vt(r, this.options)
      }),
      (this.endOfYear = (r) => {
        var a
        return (a = this.overrides) != null && a.endOfYear ? this.overrides.endOfYear(r) : yr(r)
      }),
      (this.format = (r, a, o) => {
        var i
        const s =
          (i = this.overrides) != null && i.format
            ? this.overrides.format(r, a, this.options)
            : ve(r, a, this.options)
        return this.options.numerals && this.options.numerals !== 'latn' ? this.replaceDigits(s) : s
      }),
      (this.getISOWeek = (r) => {
        var a
        return (a = this.overrides) != null && a.getISOWeek ? this.overrides.getISOWeek(r) : tt(r)
      }),
      (this.getMonth = (r, a) => {
        var o
        return (o = this.overrides) != null && o.getMonth
          ? this.overrides.getMonth(r, this.options)
          : ma(r, this.options)
      }),
      (this.getYear = (r, a) => {
        var o
        return (o = this.overrides) != null && o.getYear
          ? this.overrides.getYear(r, this.options)
          : ya(r, this.options)
      }),
      (this.getWeek = (r, a) => {
        var o
        return (o = this.overrides) != null && o.getWeek
          ? this.overrides.getWeek(r, this.options)
          : nt(r, this.options)
      }),
      (this.isAfter = (r, a) => {
        var o
        return (o = this.overrides) != null && o.isAfter ? this.overrides.isAfter(r, a) : ga(r, a)
      }),
      (this.isBefore = (r, a) => {
        var o
        return (o = this.overrides) != null && o.isBefore ? this.overrides.isBefore(r, a) : ba(r, a)
      }),
      (this.isDate = (r) => {
        var a
        return (a = this.overrides) != null && a.isDate ? this.overrides.isDate(r) : zt(r)
      }),
      (this.isSameDay = (r, a) => {
        var o
        return (o = this.overrides) != null && o.isSameDay
          ? this.overrides.isSameDay(r, a)
          : dr(r, a)
      }),
      (this.isSameMonth = (r, a) => {
        var o
        return (o = this.overrides) != null && o.isSameMonth
          ? this.overrides.isSameMonth(r, a)
          : wa(r, a)
      }),
      (this.isSameYear = (r, a) => {
        var o
        return (o = this.overrides) != null && o.isSameYear
          ? this.overrides.isSameYear(r, a)
          : Ma(r, a)
      }),
      (this.max = (r) => {
        var a
        return (a = this.overrides) != null && a.max ? this.overrides.max(r) : cr(r)
      }),
      (this.min = (r) => {
        var a
        return (a = this.overrides) != null && a.min ? this.overrides.min(r) : ur(r)
      }),
      (this.setMonth = (r, a) => {
        var o
        return (o = this.overrides) != null && o.setMonth ? this.overrides.setMonth(r, a) : ka(r, a)
      }),
      (this.setYear = (r, a) => {
        var o
        return (o = this.overrides) != null && o.setYear ? this.overrides.setYear(r, a) : Da(r, a)
      }),
      (this.startOfBroadcastWeek = (r, a) => {
        var o
        return (o = this.overrides) != null && o.startOfBroadcastWeek
          ? this.overrides.startOfBroadcastWeek(r, this)
          : Ut(r, this)
      }),
      (this.startOfDay = (r) => {
        var a
        return (a = this.overrides) != null && a.startOfDay ? this.overrides.startOfDay(r) : We(r)
      }),
      (this.startOfISOWeek = (r) => {
        var a
        return (a = this.overrides) != null && a.startOfISOWeek
          ? this.overrides.startOfISOWeek(r)
          : Oe(r)
      }),
      (this.startOfMonth = (r) => {
        var a
        return (a = this.overrides) != null && a.startOfMonth
          ? this.overrides.startOfMonth(r)
          : mr(r)
      }),
      (this.startOfWeek = (r, a) => {
        var o
        return (o = this.overrides) != null && o.startOfWeek
          ? this.overrides.startOfWeek(r, this.options)
          : me(r, this.options)
      }),
      (this.startOfYear = (r) => {
        var a
        return (a = this.overrides) != null && a.startOfYear ? this.overrides.startOfYear(r) : Rt(r)
      }),
      (this.options = { locale: Kt, ...t }),
      (this.overrides = n))
  }
  getDigitMap() {
    const { numerals: t = 'latn' } = this.options,
      n = new Intl.NumberFormat('en-US', { numberingSystem: t }),
      r = {}
    for (let a = 0; a < 10; a++) r[a.toString()] = n.format(a)
    return r
  }
  replaceDigits(t) {
    const n = this.getDigitMap()
    return t.replace(/\d/g, (r) => n[r] || r)
  }
  formatNumber(t) {
    return this.replaceDigits(t.toString())
  }
  getMonthYearOrder() {
    var n
    const t = (n = this.options.locale) == null ? void 0 : n.code
    return t && X.yearFirstLocales.has(t) ? 'year-first' : 'month-first'
  }
  formatMonthYear(t) {
    const { locale: n, timeZone: r, numerals: a } = this.options,
      o = n == null ? void 0 : n.code
    if (o && X.yearFirstLocales.has(o))
      try {
        return new Intl.DateTimeFormat(o, {
          month: 'long',
          year: 'numeric',
          timeZone: r,
          numberingSystem: a,
        }).format(t)
      } catch {}
    const s = this.getMonthYearOrder() === 'year-first' ? 'y LLLL' : 'LLLL y'
    return this.format(t, s)
  }
}
X.yearFirstLocales = new Set([
  'eu',
  'hu',
  'ja',
  'ja-Hira',
  'ja-JP',
  'ko',
  'ko-KR',
  'lt',
  'lt-LT',
  'lv',
  'lv-LV',
  'mn',
  'mn-MN',
  'zh',
  'zh-CN',
  'zh-HK',
  'zh-TW',
])
const re = new X()
class Zt {
  constructor(t, n, r = re) {
    ;((this.date = t),
      (this.displayMonth = n),
      (this.outside = !!(n && !r.isSameMonth(t, n))),
      (this.dateLib = r),
      (this.isoDate = r.format(t, 'yyyy-MM-dd')),
      (this.displayMonthId = r.format(n, 'yyyy-MM')),
      (this.dateMonthId = r.format(t, 'yyyy-MM')))
  }
  isEqualTo(t) {
    return (
      this.dateLib.isSameDay(t.date, this.date) &&
      this.dateLib.isSameMonth(t.displayMonth, this.displayMonth)
    )
  }
}
class Sa {
  constructor(t, n) {
    ;((this.date = t), (this.weeks = n))
  }
}
class Na {
  constructor(t, n) {
    ;((this.days = n), (this.weekNumber = t))
  }
}
function Ca(e) {
  return g.createElement('span', { ...e })
}
function xa(e) {
  const { size: t = 24, orientation: n = 'left', className: r, style: a } = e
  return g.createElement(
    'svg',
    { className: r, style: a, width: t, height: t, viewBox: '0 0 24 24' },
    n === 'up' &&
      g.createElement('polygon', { points: '6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28' }),
    n === 'down' &&
      g.createElement('polygon', { points: '6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72' }),
    n === 'left' &&
      g.createElement('polygon', {
        points: '16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20',
      }),
    n === 'right' &&
      g.createElement('polygon', {
        points: '8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20',
      }),
  )
}
function pa(e) {
  const { day: t, modifiers: n, ...r } = e
  return g.createElement('td', { ...r })
}
function Ta(e) {
  const { day: t, modifiers: n, ...r } = e,
    a = g.useRef(null)
  return (
    g.useEffect(() => {
      var o
      n.focused && ((o = a.current) == null || o.focus())
    }, [n.focused]),
    g.createElement('button', { ref: a, ...r })
  )
}
var y
;(function (e) {
  ;((e.Root = 'root'),
    (e.Chevron = 'chevron'),
    (e.Day = 'day'),
    (e.DayButton = 'day_button'),
    (e.CaptionLabel = 'caption_label'),
    (e.Dropdowns = 'dropdowns'),
    (e.Dropdown = 'dropdown'),
    (e.DropdownRoot = 'dropdown_root'),
    (e.Footer = 'footer'),
    (e.MonthGrid = 'month_grid'),
    (e.MonthCaption = 'month_caption'),
    (e.MonthsDropdown = 'months_dropdown'),
    (e.Month = 'month'),
    (e.Months = 'months'),
    (e.Nav = 'nav'),
    (e.NextMonthButton = 'button_next'),
    (e.PreviousMonthButton = 'button_previous'),
    (e.Week = 'week'),
    (e.Weeks = 'weeks'),
    (e.Weekday = 'weekday'),
    (e.Weekdays = 'weekdays'),
    (e.WeekNumber = 'week_number'),
    (e.WeekNumberHeader = 'week_number_header'),
    (e.YearsDropdown = 'years_dropdown'))
})(y || (y = {}))
var H
;(function (e) {
  ;((e.disabled = 'disabled'),
    (e.hidden = 'hidden'),
    (e.outside = 'outside'),
    (e.focused = 'focused'),
    (e.today = 'today'))
})(H || (H = {}))
var L
;(function (e) {
  ;((e.range_end = 'range_end'),
    (e.range_middle = 'range_middle'),
    (e.range_start = 'range_start'),
    (e.selected = 'selected'))
})(L || (L = {}))
var Q
;(function (e) {
  ;((e.weeks_before_enter = 'weeks_before_enter'),
    (e.weeks_before_exit = 'weeks_before_exit'),
    (e.weeks_after_enter = 'weeks_after_enter'),
    (e.weeks_after_exit = 'weeks_after_exit'),
    (e.caption_after_enter = 'caption_after_enter'),
    (e.caption_after_exit = 'caption_after_exit'),
    (e.caption_before_enter = 'caption_before_enter'),
    (e.caption_before_exit = 'caption_before_exit'))
})(Q || (Q = {}))
const Jt = p.createContext(void 0)
function Ie() {
  const e = p.useContext(Jt)
  if (e === void 0) throw new Error('useDayPicker() must be used within a custom component.')
  return e
}
function Ya(e) {
  const { options: t, className: n, ...r } = e,
    { classNames: a, components: o, styles: s } = Ie(),
    i = [a[y.Dropdown], n].join(' '),
    c = t == null ? void 0 : t.find(({ value: u }) => u === r.value)
  return g.createElement(
    'span',
    {
      'data-disabled': r.disabled,
      className: a[y.DropdownRoot],
      style: s == null ? void 0 : s[y.DropdownRoot],
    },
    g.createElement(
      o.Select,
      { className: i, ...r },
      t == null
        ? void 0
        : t.map(({ value: u, label: d, disabled: l }) =>
            g.createElement(o.Option, { key: u, value: u, disabled: l }, d),
          ),
    ),
    g.createElement(
      'span',
      {
        className: a[y.CaptionLabel],
        style: s == null ? void 0 : s[y.CaptionLabel],
        'aria-hidden': !0,
      },
      c == null ? void 0 : c.label,
      g.createElement(o.Chevron, {
        orientation: 'down',
        size: 18,
        className: a[y.Chevron],
        style: s == null ? void 0 : s[y.Chevron],
      }),
    ),
  )
}
function Pa(e) {
  return g.createElement('div', { ...e })
}
function _a(e) {
  return g.createElement('div', { ...e })
}
function Ea(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e
  return g.createElement('div', { ...r }, e.children)
}
function Fa(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e
  return g.createElement('div', { ...r })
}
function Ia(e) {
  return g.createElement('table', { ...e })
}
function Ba(e) {
  return g.createElement('div', { ...e })
}
function ja(e) {
  const { components: t } = Ie()
  return g.createElement(t.Dropdown, { ...e })
}
function Ha(e) {
  const { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: a, ...o } = e,
    {
      components: s,
      classNames: i,
      styles: c,
      labels: { labelPrevious: u, labelNext: d },
    } = Ie(),
    l = p.useCallback(
      (m) => {
        a && (n == null || n(m))
      },
      [a, n],
    ),
    h = p.useCallback(
      (m) => {
        r && (t == null || t(m))
      },
      [r, t],
    )
  return g.createElement(
    'nav',
    { ...o },
    g.createElement(
      s.PreviousMonthButton,
      {
        type: 'button',
        className: i[y.PreviousMonthButton],
        style: c == null ? void 0 : c[y.PreviousMonthButton],
        tabIndex: r ? void 0 : -1,
        'aria-disabled': r ? void 0 : !0,
        'aria-label': u(r),
        onClick: h,
      },
      g.createElement(s.Chevron, {
        disabled: r ? void 0 : !0,
        className: i[y.Chevron],
        style: c == null ? void 0 : c[y.Chevron],
        orientation: 'left',
      }),
    ),
    g.createElement(
      s.NextMonthButton,
      {
        type: 'button',
        className: i[y.NextMonthButton],
        style: c == null ? void 0 : c[y.NextMonthButton],
        tabIndex: a ? void 0 : -1,
        'aria-disabled': a ? void 0 : !0,
        'aria-label': d(a),
        onClick: l,
      },
      g.createElement(s.Chevron, {
        disabled: a ? void 0 : !0,
        orientation: 'right',
        className: i[y.Chevron],
        style: c == null ? void 0 : c[y.Chevron],
      }),
    ),
  )
}
function Aa(e) {
  return g.createElement('button', { ...e })
}
function qa(e) {
  return g.createElement('option', { ...e })
}
function za(e) {
  return g.createElement('button', { ...e })
}
function $a(e) {
  const { rootRef: t, ...n } = e
  return g.createElement('div', { ...n, ref: t })
}
function Ga(e) {
  return g.createElement('select', { ...e })
}
function Ra(e) {
  const { week: t, ...n } = e
  return g.createElement('tr', { ...n })
}
function Va(e) {
  return g.createElement('th', { ...e })
}
function Qa(e) {
  return g.createElement('thead', { 'aria-hidden': !0 }, g.createElement('tr', { ...e }))
}
function Xa(e) {
  const { week: t, ...n } = e
  return g.createElement('th', { ...n })
}
function Ua(e) {
  return g.createElement('th', { ...e })
}
function Ka(e) {
  return g.createElement('tbody', { ...e })
}
function Za(e) {
  const { components: t } = Ie()
  return g.createElement(t.Dropdown, { ...e })
}
const Ja = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      CaptionLabel: Ca,
      Chevron: xa,
      Day: pa,
      DayButton: Ta,
      Dropdown: Ya,
      DropdownNav: Pa,
      Footer: _a,
      Month: Ea,
      MonthCaption: Fa,
      MonthGrid: Ia,
      Months: Ba,
      MonthsDropdown: ja,
      Nav: Ha,
      NextMonthButton: Aa,
      Option: qa,
      PreviousMonthButton: za,
      Root: $a,
      Select: Ga,
      Week: Ra,
      WeekNumber: Xa,
      WeekNumberHeader: Ua,
      Weekday: Va,
      Weekdays: Qa,
      Weeks: Ka,
      YearsDropdown: Za,
    },
    Symbol.toStringTag,
    { value: 'Module' },
  ),
)
function ie(e, t, n = !1, r = re) {
  let { from: a, to: o } = e
  const { differenceInCalendarDays: s, isSameDay: i } = r
  return a && o
    ? (s(o, a) < 0 && ([a, o] = [o, a]), s(t, a) >= (n ? 1 : 0) && s(o, t) >= (n ? 1 : 0))
    : !n && o
      ? i(o, t)
      : !n && a
        ? i(a, t)
        : !1
}
function rt(e) {
  return !!(e && typeof e == 'object' && 'before' in e && 'after' in e)
}
function Be(e) {
  return !!(e && typeof e == 'object' && 'from' in e)
}
function at(e) {
  return !!(e && typeof e == 'object' && 'after' in e)
}
function ot(e) {
  return !!(e && typeof e == 'object' && 'before' in e)
}
function Lt(e) {
  return !!(e && typeof e == 'object' && 'dayOfWeek' in e)
}
function en(e, t) {
  return Array.isArray(e) && e.every(t.isDate)
}
function ce(e, t, n = re) {
  const r = Array.isArray(t) ? t : [t],
    { isSameDay: a, differenceInCalendarDays: o, isAfter: s } = n
  return r.some((i) => {
    if (typeof i == 'boolean') return i
    if (n.isDate(i)) return a(e, i)
    if (en(i, n)) return i.some((c) => a(e, c))
    if (Be(i)) return ie(i, e, !1, n)
    if (Lt(i))
      return Array.isArray(i.dayOfWeek)
        ? i.dayOfWeek.includes(e.getDay())
        : i.dayOfWeek === e.getDay()
    if (rt(i)) {
      const c = o(i.before, e),
        u = o(i.after, e),
        d = c > 0,
        l = u < 0
      return s(i.before, i.after) ? l && d : d || l
    }
    return at(i)
      ? o(e, i.after) > 0
      : ot(i)
        ? o(i.before, e) > 0
        : typeof i == 'function'
          ? i(e)
          : !1
  })
}
function La(e, t, n, r, a) {
  const {
      disabled: o,
      hidden: s,
      modifiers: i,
      showOutsideDays: c,
      broadcastCalendar: u,
      today: d = a.today(),
    } = t,
    { isSameDay: l, isSameMonth: h, startOfMonth: m, isBefore: k, endOfMonth: v, isAfter: D } = a,
    C = n && m(n),
    w = r && v(r),
    b = { [H.focused]: [], [H.outside]: [], [H.disabled]: [], [H.hidden]: [], [H.today]: [] },
    S = {}
  for (const M of e) {
    const { date: f, displayMonth: O } = M,
      Y = !!(O && !h(f, O)),
      F = !!(C && k(f, C)),
      I = !!(w && D(f, w)),
      z = !!(o && ce(f, o, a)),
      V = !!(s && ce(f, s, a)) || F || I || (!u && !c && Y) || (u && c === !1 && Y),
      j = l(f, d)
    ;(Y && b.outside.push(M),
      z && b.disabled.push(M),
      V && b.hidden.push(M),
      j && b.today.push(M),
      i &&
        Object.keys(i).forEach((A) => {
          const ae = i == null ? void 0 : i[A]
          ae && ce(f, ae, a) && (S[A] ? S[A].push(M) : (S[A] = [M]))
        }))
  }
  return (M) => {
    const f = { [H.focused]: !1, [H.disabled]: !1, [H.hidden]: !1, [H.outside]: !1, [H.today]: !1 },
      O = {}
    for (const Y in b) {
      const F = b[Y]
      f[Y] = F.some((I) => I === M)
    }
    for (const Y in S) O[Y] = S[Y].some((F) => F === M)
    return { ...f, ...O }
  }
}
function eo(e, t, n = {}) {
  return Object.entries(e)
    .filter(([, a]) => a === !0)
    .reduce(
      (a, [o]) => (n[o] ? a.push(n[o]) : t[H[o]] ? a.push(t[H[o]]) : t[L[o]] && a.push(t[L[o]]), a),
      [t[y.Day]],
    )
}
function to(e) {
  return { ...Ja, ...e }
}
function no(e) {
  const t = {
    'data-mode': e.mode ?? void 0,
    'data-required': 'required' in e ? e.required : void 0,
    'data-multiple-months': (e.numberOfMonths && e.numberOfMonths > 1) || void 0,
    'data-week-numbers': e.showWeekNumber || void 0,
    'data-broadcast-calendar': e.broadcastCalendar || void 0,
    'data-nav-layout': e.navLayout || void 0,
  }
  return (
    Object.entries(e).forEach(([n, r]) => {
      n.startsWith('data-') && (t[n] = r)
    }),
    t
  )
}
function tn() {
  const e = {}
  for (const t in y) e[y[t]] = `rdp-${y[t]}`
  for (const t in H) e[H[t]] = `rdp-${H[t]}`
  for (const t in L) e[L[t]] = `rdp-${L[t]}`
  for (const t in Q) e[Q[t]] = `rdp-${Q[t]}`
  return e
}
function ro(e, t, n) {
  return (n ?? new X(t)).formatMonthYear(e)
}
function ao(e, t, n) {
  return (n ?? new X(t)).format(e, 'd')
}
function oo(e, t = re) {
  return t.format(e, 'LLLL')
}
function so(e, t, n) {
  return (n ?? new X(t)).format(e, 'cccccc')
}
function io(e, t = re) {
  return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`)
}
function co() {
  return ''
}
function uo(e, t = re) {
  return t.format(e, 'yyyy')
}
const fo = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      formatCaption: ro,
      formatDay: ao,
      formatMonthDropdown: oo,
      formatWeekNumber: io,
      formatWeekNumberHeader: co,
      formatWeekdayName: so,
      formatYearDropdown: uo,
    },
    Symbol.toStringTag,
    { value: 'Module' },
  ),
)
function lo(e) {
  return { ...fo, ...e }
}
function nn(e, t, n, r) {
  let a = (r ?? new X(n)).format(e, 'PPPP')
  return (t.today && (a = `Today, ${a}`), t.selected && (a = `${a}, selected`), a)
}
function rn(e, t, n) {
  return (n ?? new X(t)).formatMonthYear(e)
}
function an(e, t, n, r) {
  let a = (r ?? new X(n)).format(e, 'PPPP')
  return (t != null && t.today && (a = `Today, ${a}`), a)
}
function on(e) {
  return 'Choose the Month'
}
function sn() {
  return ''
}
const ho = 'Go to the Next Month'
function cn(e, t) {
  return ho
}
function un(e) {
  return 'Go to the Previous Month'
}
function dn(e, t, n) {
  return (n ?? new X(t)).format(e, 'cccc')
}
function fn(e, t) {
  return `Week ${e}`
}
function ln(e) {
  return 'Week Number'
}
function hn(e) {
  return 'Choose the Year'
}
const mo = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        labelDayButton: nn,
        labelGrid: rn,
        labelGridcell: an,
        labelMonthDropdown: on,
        labelNav: sn,
        labelNext: cn,
        labelPrevious: un,
        labelWeekNumber: fn,
        labelWeekNumberHeader: ln,
        labelWeekday: dn,
        labelYearDropdown: hn,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  ),
  J = (e, t, n) => t || (n ? (typeof n == 'function' ? n : (...r) => n) : e)
function yo(e, t) {
  var r
  const n = ((r = t.locale) == null ? void 0 : r.labels) ?? {}
  return {
    ...mo,
    ...(e ?? {}),
    labelDayButton: J(nn, e == null ? void 0 : e.labelDayButton, n.labelDayButton),
    labelMonthDropdown: J(on, e == null ? void 0 : e.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: J(cn, e == null ? void 0 : e.labelNext, n.labelNext),
    labelPrevious: J(un, e == null ? void 0 : e.labelPrevious, n.labelPrevious),
    labelWeekNumber: J(fn, e == null ? void 0 : e.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: J(hn, e == null ? void 0 : e.labelYearDropdown, n.labelYearDropdown),
    labelGrid: J(rn, e == null ? void 0 : e.labelGrid, n.labelGrid),
    labelGridcell: J(an, e == null ? void 0 : e.labelGridcell, n.labelGridcell),
    labelNav: J(sn, e == null ? void 0 : e.labelNav, n.labelNav),
    labelWeekNumberHeader: J(
      ln,
      e == null ? void 0 : e.labelWeekNumberHeader,
      n.labelWeekNumberHeader,
    ),
    labelWeekday: J(dn, e == null ? void 0 : e.labelWeekday, n.labelWeekday),
  }
}
function go(e, t, n, r, a) {
  const { startOfMonth: o, startOfYear: s, endOfYear: i, eachMonthOfInterval: c, getMonth: u } = a
  return c({ start: s(e), end: i(e) }).map((h) => {
    const m = r.formatMonthDropdown(h, a),
      k = u(h),
      v = (t && h < o(t)) || (n && h > o(n)) || !1
    return { value: k, label: m, disabled: v }
  })
}
function bo(e, t = {}, n = {}) {
  let r = { ...(t == null ? void 0 : t[y.Day]) }
  return (
    Object.entries(e)
      .filter(([, a]) => a === !0)
      .forEach(([a]) => {
        r = { ...r, ...(n == null ? void 0 : n[a]) }
      }),
    r
  )
}
function wo(e, t, n, r) {
  const a = r ?? e.today(),
    o = n ? e.startOfBroadcastWeek(a, e) : t ? e.startOfISOWeek(a) : e.startOfWeek(a),
    s = []
  for (let i = 0; i < 7; i++) {
    const c = e.addDays(o, i)
    s.push(c)
  }
  return s
}
function Mo(e, t, n, r, a = !1) {
  if (!e || !t) return
  const { startOfYear: o, endOfYear: s, eachYearOfInterval: i, getYear: c } = r,
    u = o(e),
    d = s(t),
    l = i({ start: u, end: d })
  return (
    a && l.reverse(),
    l.map((h) => {
      const m = n.formatYearDropdown(h, r)
      return { value: c(h), label: m, disabled: !1 }
    })
  )
}
function ko(e, t = {}) {
  var i
  const { weekStartsOn: n, locale: r } = t,
    a = n ?? ((i = r == null ? void 0 : r.options) == null ? void 0 : i.weekStartsOn) ?? 0,
    o = (c) => {
      const u = typeof c == 'number' || typeof c == 'string' ? new Date(c) : c
      return new R(u.getFullYear(), u.getMonth(), u.getDate(), 12, 0, 0, e)
    },
    s = (c) => {
      const u = o(c)
      return new Date(u.getFullYear(), u.getMonth(), u.getDate(), 0, 0, 0, 0)
    }
  return {
    today: () => o(R.tz(e)),
    newDate: (c, u, d) => new R(c, u, d, 12, 0, 0, e),
    startOfDay: (c) => o(c),
    startOfWeek: (c, u) => {
      const d = o(c),
        l = (u == null ? void 0 : u.weekStartsOn) ?? a,
        h = (d.getDay() - l + 7) % 7
      return (d.setDate(d.getDate() - h), d)
    },
    startOfISOWeek: (c) => {
      const u = o(c),
        d = (u.getDay() - 1 + 7) % 7
      return (u.setDate(u.getDate() - d), u)
    },
    startOfMonth: (c) => {
      const u = o(c)
      return (u.setDate(1), u)
    },
    startOfYear: (c) => {
      const u = o(c)
      return (u.setMonth(0, 1), u)
    },
    endOfWeek: (c, u) => {
      const d = o(c),
        m = (((((u == null ? void 0 : u.weekStartsOn) ?? a) + 6) % 7) - d.getDay() + 7) % 7
      return (d.setDate(d.getDate() + m), d)
    },
    endOfISOWeek: (c) => {
      const u = o(c),
        d = (7 - u.getDay()) % 7
      return (u.setDate(u.getDate() + d), u)
    },
    endOfMonth: (c) => {
      const u = o(c)
      return (u.setMonth(u.getMonth() + 1, 0), u)
    },
    endOfYear: (c) => {
      const u = o(c)
      return (u.setMonth(11, 31), u)
    },
    eachMonthOfInterval: (c) => {
      const u = o(c.start),
        d = o(c.end),
        l = [],
        h = new R(u.getFullYear(), u.getMonth(), 1, 12, 0, 0, e),
        m = d.getFullYear() * 12 + d.getMonth()
      for (; h.getFullYear() * 12 + h.getMonth() <= m; )
        (l.push(new R(h, e)), h.setMonth(h.getMonth() + 1, 1))
      return l
    },
    addDays: (c, u) => {
      const d = o(c)
      return (d.setDate(d.getDate() + u), d)
    },
    addWeeks: (c, u) => {
      const d = o(c)
      return (d.setDate(d.getDate() + u * 7), d)
    },
    addMonths: (c, u) => {
      const d = o(c)
      return (d.setMonth(d.getMonth() + u), d)
    },
    addYears: (c, u) => {
      const d = o(c)
      return (d.setFullYear(d.getFullYear() + u), d)
    },
    eachYearOfInterval: (c) => {
      const u = o(c.start),
        d = o(c.end),
        l = [],
        h = new R(u.getFullYear(), 0, 1, 12, 0, 0, e)
      for (; h.getFullYear() <= d.getFullYear(); )
        (l.push(new R(h, e)), h.setFullYear(h.getFullYear() + 1, 0, 1))
      return l
    },
    getWeek: (c, u) => {
      var l
      const d = s(c)
      return nt(d, {
        weekStartsOn: (u == null ? void 0 : u.weekStartsOn) ?? a,
        firstWeekContainsDate:
          (u == null ? void 0 : u.firstWeekContainsDate) ??
          ((l = r == null ? void 0 : r.options) == null ? void 0 : l.firstWeekContainsDate) ??
          1,
      })
    },
    getISOWeek: (c) => {
      const u = s(c)
      return tt(u)
    },
    differenceInCalendarDays: (c, u) => {
      const d = s(c),
        l = s(u)
      return et(d, l)
    },
    differenceInCalendarMonths: (c, u) => {
      const d = s(c),
        l = s(u)
      return $t(d, l)
    },
  }
}
const Ne = (e) => (e instanceof HTMLElement ? e : null),
  Xe = (e) => [...(e.querySelectorAll('[data-animated-month]') ?? [])],
  Do = (e) => Ne(e.querySelector('[data-animated-month]')),
  Ue = (e) => Ne(e.querySelector('[data-animated-caption]')),
  Ke = (e) => Ne(e.querySelector('[data-animated-weeks]')),
  vo = (e) => Ne(e.querySelector('[data-animated-nav]')),
  Oo = (e) => Ne(e.querySelector('[data-animated-weekdays]'))
function Wo(e, t, { classNames: n, months: r, focused: a, dateLib: o }) {
  const s = p.useRef(null),
    i = p.useRef(r),
    c = p.useRef(!1)
  p.useLayoutEffect(() => {
    const u = i.current
    if (
      ((i.current = r),
      !t ||
        !e.current ||
        !(e.current instanceof HTMLElement) ||
        r.length === 0 ||
        u.length === 0 ||
        r.length !== u.length)
    )
      return
    const d = o.isSameMonth(r[0].date, u[0].date),
      l = o.isAfter(r[0].date, u[0].date),
      h = l ? n[Q.caption_after_enter] : n[Q.caption_before_enter],
      m = l ? n[Q.weeks_after_enter] : n[Q.weeks_before_enter],
      k = s.current,
      v = e.current.cloneNode(!0)
    if (
      (v instanceof HTMLElement
        ? (Xe(v).forEach((b) => {
            if (!(b instanceof HTMLElement)) return
            const S = Do(b)
            S && b.contains(S) && b.removeChild(S)
            const M = Ue(b)
            M && M.classList.remove(h)
            const f = Ke(b)
            f && f.classList.remove(m)
          }),
          (s.current = v))
        : (s.current = null),
      c.current || d || a)
    )
      return
    const D = k instanceof HTMLElement ? Xe(k) : [],
      C = Xe(e.current)
    if (
      C != null &&
      C.every((w) => w instanceof HTMLElement) &&
      D != null &&
      D.every((w) => w instanceof HTMLElement)
    ) {
      ;((c.current = !0), (e.current.style.isolation = 'isolate'))
      const w = vo(e.current)
      ;(w && (w.style.zIndex = '1'),
        C.forEach((b, S) => {
          const M = D[S]
          if (!M) return
          ;((b.style.position = 'relative'), (b.style.overflow = 'hidden'))
          const f = Ue(b)
          f && f.classList.add(h)
          const O = Ke(b)
          O && O.classList.add(m)
          const Y = () => {
            ;((c.current = !1),
              e.current && (e.current.style.isolation = ''),
              w && (w.style.zIndex = ''),
              f && f.classList.remove(h),
              O && O.classList.remove(m),
              (b.style.position = ''),
              (b.style.overflow = ''),
              b.contains(M) && b.removeChild(M))
          }
          ;((M.style.pointerEvents = 'none'),
            (M.style.position = 'absolute'),
            (M.style.overflow = 'hidden'),
            M.setAttribute('aria-hidden', 'true'))
          const F = Oo(M)
          F && (F.style.opacity = '0')
          const I = Ue(M)
          I &&
            (I.classList.add(l ? n[Q.caption_before_exit] : n[Q.caption_after_exit]),
            I.addEventListener('animationend', Y))
          const z = Ke(M)
          ;(z && z.classList.add(l ? n[Q.weeks_before_exit] : n[Q.weeks_after_exit]),
            b.insertBefore(M, b.firstChild))
        }))
    }
  })
}
function So(e, t, n, r) {
  const a = e[0],
    o = e[e.length - 1],
    { ISOWeek: s, fixedWeeks: i, broadcastCalendar: c } = n ?? {},
    {
      addDays: u,
      differenceInCalendarDays: d,
      differenceInCalendarMonths: l,
      endOfBroadcastWeek: h,
      endOfISOWeek: m,
      endOfMonth: k,
      endOfWeek: v,
      isAfter: D,
      startOfBroadcastWeek: C,
      startOfISOWeek: w,
      startOfWeek: b,
    } = r,
    S = c ? C(a, r) : s ? w(a) : b(a),
    M = c ? h(o) : s ? m(k(o)) : v(k(o)),
    f = t && (c ? h(t) : s ? m(t) : v(t)),
    O = f && D(M, f) ? f : M,
    Y = d(O, S),
    F = l(o, a) + 1,
    I = []
  for (let j = 0; j <= Y; j++) {
    const A = u(S, j)
    I.push(A)
  }
  const V = (c ? 35 : 42) * F
  if (i && I.length < V) {
    const j = V - I.length
    for (let A = 0; A < j; A++) {
      const ae = u(I[I.length - 1], 1)
      I.push(ae)
    }
  }
  return I
}
function No(e) {
  const t = []
  return e.reduce((n, r) => {
    const a = r.weeks.reduce((o, s) => o.concat(s.days.slice()), t.slice())
    return n.concat(a.slice())
  }, t.slice())
}
function Co(e, t, n, r) {
  const { numberOfMonths: a = 1 } = n,
    o = []
  for (let s = 0; s < a; s++) {
    const i = r.addMonths(e, s)
    if (t && i > t) break
    o.push(i)
  }
  return o
}
function Wt(e, t, n, r) {
  const { month: a, defaultMonth: o, today: s = r.today(), numberOfMonths: i = 1 } = e
  let c = a || o || s
  const { differenceInCalendarMonths: u, addMonths: d, startOfMonth: l } = r
  if (n && u(n, c) < i - 1) {
    const h = -1 * (i - 1)
    c = d(n, h)
  }
  return (t && u(c, t) < 0 && (c = t), l(c))
}
function xo(e, t, n, r) {
  const {
      addDays: a,
      endOfBroadcastWeek: o,
      endOfISOWeek: s,
      endOfMonth: i,
      endOfWeek: c,
      getISOWeek: u,
      getWeek: d,
      startOfBroadcastWeek: l,
      startOfISOWeek: h,
      startOfWeek: m,
    } = r,
    k = e.reduce((v, D) => {
      const C = n.broadcastCalendar ? l(D, r) : n.ISOWeek ? h(D) : m(D),
        w = n.broadcastCalendar ? o(D) : n.ISOWeek ? s(i(D)) : c(i(D)),
        b = t.filter((O) => O >= C && O <= w),
        S = n.broadcastCalendar ? 35 : 42
      if (n.fixedWeeks && b.length < S) {
        const O = t.filter((Y) => {
          const F = S - b.length
          return Y > w && Y <= a(w, F)
        })
        b.push(...O)
      }
      const M = b.reduce((O, Y) => {
          const F = n.ISOWeek ? u(Y) : d(Y),
            I = O.find((V) => V.weekNumber === F),
            z = new Zt(Y, D, r)
          return (I ? I.days.push(z) : O.push(new Na(F, [z])), O)
        }, []),
        f = new Sa(D, M)
      return (v.push(f), v)
    }, [])
  return n.reverseMonths ? k.reverse() : k
}
function po(e, t) {
  let { startMonth: n, endMonth: r } = e
  const {
      startOfYear: a,
      startOfDay: o,
      startOfMonth: s,
      endOfMonth: i,
      addYears: c,
      endOfYear: u,
      today: d,
    } = t,
    l = e.captionLayout === 'dropdown' || e.captionLayout === 'dropdown-years'
  return (
    n ? (n = s(n)) : !n && l && (n = a(c(e.today ?? d(), -100))),
    r ? (r = i(r)) : !r && l && (r = u(e.today ?? d())),
    [n && o(n), r && o(r)]
  )
}
function To(e, t, n, r) {
  if (n.disableNavigation) return
  const { pagedNavigation: a, numberOfMonths: o = 1 } = n,
    { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r,
    u = a ? o : 1,
    d = s(e)
  if (!t) return i(d, u)
  if (!(c(t, e) < o)) return i(d, u)
}
function Yo(e, t, n, r) {
  if (n.disableNavigation) return
  const { pagedNavigation: a, numberOfMonths: o } = n,
    { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r,
    u = a ? (o ?? 1) : 1,
    d = s(e)
  if (!t) return i(d, -u)
  if (!(c(d, t) <= 0)) return i(d, -u)
}
function Po(e) {
  const t = []
  return e.reduce((n, r) => n.concat(r.weeks.slice()), t.slice())
}
function je(e, t) {
  const [n, r] = p.useState(e)
  return [t === void 0 ? n : t, r]
}
function _o(e, t) {
  var S
  const [n, r] = po(e, t),
    { startOfMonth: a, endOfMonth: o } = t,
    s = Wt(e, n, r, t),
    [i, c] = je(s, e.month ? s : void 0)
  p.useEffect(() => {
    const M = Wt(e, n, r, t)
    c(M)
  }, [e.timeZone])
  const {
      months: u,
      weeks: d,
      days: l,
      previousMonth: h,
      nextMonth: m,
    } = p.useMemo(() => {
      const M = Co(i, r, { numberOfMonths: e.numberOfMonths }, t),
        f = So(
          M,
          e.endMonth ? o(e.endMonth) : void 0,
          { ISOWeek: e.ISOWeek, fixedWeeks: e.fixedWeeks, broadcastCalendar: e.broadcastCalendar },
          t,
        ),
        O = xo(
          M,
          f,
          {
            broadcastCalendar: e.broadcastCalendar,
            fixedWeeks: e.fixedWeeks,
            ISOWeek: e.ISOWeek,
            reverseMonths: e.reverseMonths,
          },
          t,
        ),
        Y = Po(O),
        F = No(O),
        I = Yo(i, n, e, t),
        z = To(i, r, e, t)
      return { months: O, weeks: Y, days: F, previousMonth: I, nextMonth: z }
    }, [
      t,
      i.getTime(),
      r == null ? void 0 : r.getTime(),
      n == null ? void 0 : n.getTime(),
      e.disableNavigation,
      e.broadcastCalendar,
      (S = e.endMonth) == null ? void 0 : S.getTime(),
      e.fixedWeeks,
      e.ISOWeek,
      e.numberOfMonths,
      e.pagedNavigation,
      e.reverseMonths,
    ]),
    { disableNavigation: k, onMonthChange: v } = e,
    D = (M) => d.some((f) => f.days.some((O) => O.isEqualTo(M))),
    C = (M) => {
      if (k) return
      let f = a(M)
      ;(n && f < a(n) && (f = a(n)), r && f > a(r) && (f = a(r)), c(f), v == null || v(f))
    }
  return {
    months: u,
    weeks: d,
    days: l,
    navStart: n,
    navEnd: r,
    previousMonth: h,
    nextMonth: m,
    goToMonth: C,
    goToDay: (M) => {
      D(M) || C(M.date)
    },
  }
}
var te
;(function (e) {
  ;((e[(e.Today = 0)] = 'Today'),
    (e[(e.Selected = 1)] = 'Selected'),
    (e[(e.LastFocused = 2)] = 'LastFocused'),
    (e[(e.FocusedModifier = 3)] = 'FocusedModifier'))
})(te || (te = {}))
function St(e) {
  return !e[H.disabled] && !e[H.hidden] && !e[H.outside]
}
function Eo(e, t, n, r) {
  let a,
    o = -1
  for (const s of e) {
    const i = t(s)
    St(i) &&
      (i[H.focused] && o < te.FocusedModifier
        ? ((a = s), (o = te.FocusedModifier))
        : r != null && r.isEqualTo(s) && o < te.LastFocused
          ? ((a = s), (o = te.LastFocused))
          : n(s.date) && o < te.Selected
            ? ((a = s), (o = te.Selected))
            : i[H.today] && o < te.Today && ((a = s), (o = te.Today)))
  }
  return (a || (a = e.find((s) => St(t(s)))), a)
}
function Fo(e, t, n, r, a, o, s) {
  const { ISOWeek: i, broadcastCalendar: c } = o,
    {
      addDays: u,
      addMonths: d,
      addWeeks: l,
      addYears: h,
      endOfBroadcastWeek: m,
      endOfISOWeek: k,
      endOfWeek: v,
      max: D,
      min: C,
      startOfBroadcastWeek: w,
      startOfISOWeek: b,
      startOfWeek: S,
    } = s
  let f = {
    day: u,
    week: l,
    month: d,
    year: h,
    startOfWeek: (O) => (c ? w(O, s) : i ? b(O) : S(O)),
    endOfWeek: (O) => (c ? m(O) : i ? k(O) : v(O)),
  }[e](n, t === 'after' ? 1 : -1)
  return (t === 'before' && r ? (f = D([r, f])) : t === 'after' && a && (f = C([a, f])), f)
}
function mn(e, t, n, r, a, o, s, i = 0) {
  if (i > 365) return
  const c = Fo(e, t, n.date, r, a, o, s),
    u = !!(o.disabled && ce(c, o.disabled, s)),
    d = !!(o.hidden && ce(c, o.hidden, s)),
    l = c,
    h = new Zt(c, l, s)
  return !u && !d ? h : mn(e, t, h, r, a, o, s, i + 1)
}
function Io(e, t, n, r, a) {
  const { autoFocus: o } = e,
    [s, i] = p.useState(),
    c = Eo(t.days, n, r || (() => !1), s),
    [u, d] = p.useState(o ? c : void 0)
  return {
    isFocusTarget: (v) => !!(c != null && c.isEqualTo(v)),
    setFocused: d,
    focused: u,
    blur: () => {
      ;(i(u), d(void 0))
    },
    moveFocus: (v, D) => {
      if (!u) return
      const C = mn(v, D, u, t.navStart, t.navEnd, e, a)
      C && ((e.disableNavigation && !t.days.some((b) => b.isEqualTo(C))) || (t.goToDay(C), d(C)))
    },
  }
}
function Bo(e, t) {
  const { selected: n, required: r, onSelect: a } = e,
    [o, s] = je(n, a ? n : void 0),
    i = a ? n : o,
    { isSameDay: c } = t,
    u = (m) => (i == null ? void 0 : i.some((k) => c(k, m))) ?? !1,
    { min: d, max: l } = e
  return {
    selected: i,
    select: (m, k, v) => {
      let D = [...(i ?? [])]
      if (u(m)) {
        if ((i == null ? void 0 : i.length) === d || (r && (i == null ? void 0 : i.length) === 1))
          return
        D = i == null ? void 0 : i.filter((C) => !c(C, m))
      } else (i == null ? void 0 : i.length) === l ? (D = [m]) : (D = [...D, m])
      return (a || s(D), a == null || a(D, m, k, v), D)
    },
    isSelected: u,
  }
}
function jo(e, t, n = 0, r = 0, a = !1, o = re) {
  const { from: s, to: i } = t || {},
    { isSameDay: c, isAfter: u, isBefore: d } = o
  let l
  if (!s && !i) l = { from: e, to: n > 0 ? void 0 : e }
  else if (s && !i)
    c(s, e)
      ? n === 0
        ? (l = { from: s, to: e })
        : a
          ? (l = { from: s, to: void 0 })
          : (l = void 0)
      : d(e, s)
        ? (l = { from: e, to: s })
        : (l = { from: s, to: e })
  else if (s && i)
    if (c(s, e) && c(i, e)) a ? (l = { from: s, to: i }) : (l = void 0)
    else if (c(s, e)) l = { from: s, to: n > 0 ? void 0 : e }
    else if (c(i, e)) l = { from: e, to: n > 0 ? void 0 : e }
    else if (d(e, s)) l = { from: e, to: i }
    else if (u(e, s)) l = { from: s, to: e }
    else if (u(e, i)) l = { from: s, to: e }
    else throw new Error('Invalid range')
  if (l != null && l.from && l != null && l.to) {
    const h = o.differenceInCalendarDays(l.to, l.from)
    r > 0 && h > r ? (l = { from: e, to: void 0 }) : n > 1 && h < n && (l = { from: e, to: void 0 })
  }
  return l
}
function Ho(e, t, n = re) {
  const r = Array.isArray(t) ? t : [t]
  let a = e.from
  const o = n.differenceInCalendarDays(e.to, e.from),
    s = Math.min(o, 6)
  for (let i = 0; i <= s; i++) {
    if (r.includes(a.getDay())) return !0
    a = n.addDays(a, 1)
  }
  return !1
}
function Nt(e, t, n = re) {
  return ie(e, t.from, !1, n) || ie(e, t.to, !1, n) || ie(t, e.from, !1, n) || ie(t, e.to, !1, n)
}
function Ao(e, t, n = re) {
  const r = Array.isArray(t) ? t : [t]
  if (
    r
      .filter((i) => typeof i != 'function')
      .some((i) =>
        typeof i == 'boolean'
          ? i
          : n.isDate(i)
            ? ie(e, i, !1, n)
            : en(i, n)
              ? i.some((c) => ie(e, c, !1, n))
              : Be(i)
                ? i.from && i.to
                  ? Nt(e, { from: i.from, to: i.to }, n)
                  : !1
                : Lt(i)
                  ? Ho(e, i.dayOfWeek, n)
                  : rt(i)
                    ? n.isAfter(i.before, i.after)
                      ? Nt(e, { from: n.addDays(i.after, 1), to: n.addDays(i.before, -1) }, n)
                      : ce(e.from, i, n) || ce(e.to, i, n)
                    : at(i) || ot(i)
                      ? ce(e.from, i, n) || ce(e.to, i, n)
                      : !1,
      )
  )
    return !0
  const s = r.filter((i) => typeof i == 'function')
  if (s.length) {
    let i = e.from
    const c = n.differenceInCalendarDays(e.to, e.from)
    for (let u = 0; u <= c; u++) {
      if (s.some((d) => d(i))) return !0
      i = n.addDays(i, 1)
    }
  }
  return !1
}
function qo(e, t) {
  const {
      disabled: n,
      excludeDisabled: r,
      resetOnSelect: a,
      selected: o,
      required: s,
      onSelect: i,
    } = e,
    [c, u] = je(o, i ? o : void 0),
    d = i ? o : c
  return {
    selected: d,
    select: (m, k, v) => {
      const { min: D, max: C } = e
      let w
      if (m) {
        const b = d == null ? void 0 : d.from,
          S = d == null ? void 0 : d.to,
          M = !!b && !!S,
          f = !!b && !!S && t.isSameDay(b, S) && t.isSameDay(m, b)
        a && (M || !(d != null && d.from))
          ? !s && f
            ? (w = void 0)
            : (w = { from: m, to: void 0 })
          : (w = jo(m, d, D, C, s, t))
      }
      return (
        r &&
          n &&
          w != null &&
          w.from &&
          w.to &&
          Ao({ from: w.from, to: w.to }, n, t) &&
          ((w.from = m), (w.to = void 0)),
        i || u(w),
        i == null || i(w, m, k, v),
        w
      )
    },
    isSelected: (m) => d && ie(d, m, !1, t),
  }
}
function zo(e, t) {
  const { selected: n, required: r, onSelect: a } = e,
    [o, s] = je(n, a ? n : void 0),
    i = a ? n : o,
    { isSameDay: c } = t
  return {
    selected: i,
    select: (l, h, m) => {
      let k = l
      return (!r && i && i && c(l, i) && (k = void 0), a || s(k), a == null || a(k, l, h, m), k)
    },
    isSelected: (l) => (i ? c(i, l) : !1),
  }
}
function $o(e, t) {
  const n = zo(e, t),
    r = Bo(e, t),
    a = qo(e, t)
  switch (e.mode) {
    case 'single':
      return n
    case 'multiple':
      return r
    case 'range':
      return a
    default:
      return
  }
}
function U(e, t) {
  return e instanceof R && e.timeZone === t ? e : new R(e, t)
}
function le(e, t, n) {
  return U(e, t)
}
function Ct(e, t, n) {
  return typeof e == 'boolean' || typeof e == 'function'
    ? e
    : e instanceof Date
      ? le(e, t)
      : Array.isArray(e)
        ? e.map((r) => (r instanceof Date ? le(r, t) : r))
        : Be(e)
          ? { ...e, from: e.from ? U(e.from, t) : e.from, to: e.to ? U(e.to, t) : e.to }
          : rt(e)
            ? { before: le(e.before, t), after: le(e.after, t) }
            : at(e)
              ? { after: le(e.after, t) }
              : ot(e)
                ? { before: le(e.before, t) }
                : e
}
function Ze(e, t, n) {
  return e && (Array.isArray(e) ? e.map((r) => Ct(r, t)) : Ct(e, t))
}
function Go(e) {
  var lt
  let t = e
  const n = t.timeZone
  if (
    n &&
    ((t = { ...e, timeZone: n }),
    t.today && (t.today = U(t.today, n)),
    t.month && (t.month = U(t.month, n)),
    t.defaultMonth && (t.defaultMonth = U(t.defaultMonth, n)),
    t.startMonth && (t.startMonth = U(t.startMonth, n)),
    t.endMonth && (t.endMonth = U(t.endMonth, n)),
    t.mode === 'single' && t.selected
      ? (t.selected = U(t.selected, n))
      : t.mode === 'multiple' && t.selected
        ? (t.selected = (lt = t.selected) == null ? void 0 : lt.map((W) => U(W, n)))
        : t.mode === 'range' &&
          t.selected &&
          (t.selected = {
            from: t.selected.from ? U(t.selected.from, n) : t.selected.from,
            to: t.selected.to ? U(t.selected.to, n) : t.selected.to,
          }),
    t.disabled !== void 0 && (t.disabled = Ze(t.disabled, n)),
    t.hidden !== void 0 && (t.hidden = Ze(t.hidden, n)),
    t.modifiers)
  ) {
    const W = {}
    ;(Object.keys(t.modifiers).forEach((x) => {
      var N
      W[x] = Ze((N = t.modifiers) == null ? void 0 : N[x], n)
    }),
      (t.modifiers = W))
  }
  const {
    components: r,
    formatters: a,
    labels: o,
    dateLib: s,
    locale: i,
    classNames: c,
  } = p.useMemo(() => {
    const W = { ...Kt, ...t.locale },
      x = t.broadcastCalendar ? 1 : t.weekStartsOn,
      N = t.noonSafe && t.timeZone ? ko(t.timeZone, { weekStartsOn: x, locale: W }) : void 0,
      q = t.dateLib && N ? { ...N, ...t.dateLib } : (t.dateLib ?? N),
      P = new X(
        {
          locale: W,
          weekStartsOn: x,
          firstWeekContainsDate: t.firstWeekContainsDate,
          useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
          useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
          timeZone: t.timeZone,
          numerals: t.numerals,
        },
        q,
      )
    return {
      dateLib: P,
      components: to(t.components),
      formatters: lo(t.formatters),
      labels: yo(t.labels, P.options),
      locale: W,
      classNames: { ...tn(), ...t.classNames },
    }
  }, [
    t.locale,
    t.broadcastCalendar,
    t.weekStartsOn,
    t.firstWeekContainsDate,
    t.useAdditionalWeekYearTokens,
    t.useAdditionalDayOfYearTokens,
    t.timeZone,
    t.numerals,
    t.dateLib,
    t.noonSafe,
    t.components,
    t.formatters,
    t.labels,
    t.classNames,
  ])
  t.today || (t = { ...t, today: s.today() })
  const {
      captionLayout: u,
      mode: d,
      navLayout: l,
      numberOfMonths: h = 1,
      onDayBlur: m,
      onDayClick: k,
      onDayFocus: v,
      onDayKeyDown: D,
      onDayMouseEnter: C,
      onDayMouseLeave: w,
      onNextClick: b,
      onPrevClick: S,
      showWeekNumber: M,
      styles: f,
    } = t,
    {
      formatCaption: O,
      formatDay: Y,
      formatMonthDropdown: F,
      formatWeekNumber: I,
      formatWeekNumberHeader: z,
      formatWeekdayName: V,
      formatYearDropdown: j,
    } = a,
    A = _o(t, s),
    {
      days: ae,
      months: ge,
      navStart: He,
      navEnd: Ae,
      previousMonth: K,
      nextMonth: Z,
      goToMonth: oe,
    } = A,
    qe = La(ae, t, He, Ae, s),
    { isSelected: be, select: we, selected: xe } = $o(t, s) ?? {},
    {
      blur: st,
      focused: pe,
      isFocusTarget: yn,
      moveFocus: it,
      setFocused: Te,
    } = Io(t, A, qe, be ?? (() => !1), s),
    {
      labelDayButton: gn,
      labelGridcell: bn,
      labelGrid: wn,
      labelMonthDropdown: Mn,
      labelNav: ct,
      labelPrevious: kn,
      labelNext: Dn,
      labelWeekday: vn,
      labelWeekNumber: On,
      labelWeekNumberHeader: Wn,
      labelYearDropdown: Sn,
    } = o,
    Nn = p.useMemo(
      () => wo(s, t.ISOWeek, t.broadcastCalendar, t.today),
      [s, t.ISOWeek, t.broadcastCalendar, t.today],
    ),
    ut = d !== void 0 || k !== void 0,
    ze = p.useCallback(() => {
      K && (oe(K), S == null || S(K))
    }, [K, oe, S]),
    $e = p.useCallback(() => {
      Z && (oe(Z), b == null || b(Z))
    }, [oe, Z, b]),
    Cn = p.useCallback(
      (W, x) => (N) => {
        ;(N.preventDefault(),
          N.stopPropagation(),
          Te(W),
          !x.disabled && (we == null || we(W.date, x, N), k == null || k(W.date, x, N)))
      },
      [we, k, Te],
    ),
    xn = p.useCallback(
      (W, x) => (N) => {
        ;(Te(W), v == null || v(W.date, x, N))
      },
      [v, Te],
    ),
    pn = p.useCallback(
      (W, x) => (N) => {
        ;(st(), m == null || m(W.date, x, N))
      },
      [st, m],
    ),
    Tn = p.useCallback(
      (W, x) => (N) => {
        const q = {
          ArrowLeft: [N.shiftKey ? 'month' : 'day', t.dir === 'rtl' ? 'after' : 'before'],
          ArrowRight: [N.shiftKey ? 'month' : 'day', t.dir === 'rtl' ? 'before' : 'after'],
          ArrowDown: [N.shiftKey ? 'year' : 'week', 'after'],
          ArrowUp: [N.shiftKey ? 'year' : 'week', 'before'],
          PageUp: [N.shiftKey ? 'year' : 'month', 'before'],
          PageDown: [N.shiftKey ? 'year' : 'month', 'after'],
          Home: ['startOfWeek', 'before'],
          End: ['endOfWeek', 'after'],
        }
        if (q[N.key]) {
          ;(N.preventDefault(), N.stopPropagation())
          const [P, ee] = q[N.key]
          it(P, ee)
        }
        D == null || D(W.date, x, N)
      },
      [it, D, t.dir],
    ),
    Yn = p.useCallback(
      (W, x) => (N) => {
        C == null || C(W.date, x, N)
      },
      [C],
    ),
    Pn = p.useCallback(
      (W, x) => (N) => {
        w == null || w(W.date, x, N)
      },
      [w],
    ),
    _n = p.useCallback(
      (W, x) => (N) => {
        const q = Number(N.target.value),
          P = s.setMonth(s.startOfMonth(W), q)
        oe(s.addMonths(P, -x))
      },
      [s, oe],
    ),
    En = p.useCallback(
      (W, x) => (N) => {
        const q = Number(N.target.value),
          P = s.setYear(s.startOfMonth(W), q)
        oe(s.addMonths(P, -x))
      },
      [s, oe],
    ),
    { className: Fn, style: In } = p.useMemo(
      () => ({
        className: [c[y.Root], t.className].filter(Boolean).join(' '),
        style: { ...(f == null ? void 0 : f[y.Root]), ...t.style },
      }),
      [c, t.className, t.style, f],
    ),
    Bn = no(t),
    dt = (W) => {
      const x = f == null ? void 0 : f[y.Dropdown],
        N = f == null ? void 0 : f[W]
      if (!(!x && !N)) return { ...x, ...N }
    },
    ft = p.useRef(null)
  Wo(ft, !!t.animate, { classNames: c, months: ge, focused: pe, dateLib: s })
  const jn = {
    dayPickerProps: t,
    selected: xe,
    select: we,
    isSelected: be,
    months: ge,
    nextMonth: Z,
    previousMonth: K,
    goToMonth: oe,
    getModifiers: qe,
    components: r,
    classNames: c,
    styles: f,
    labels: o,
    formatters: a,
  }
  return g.createElement(
    Jt.Provider,
    { value: jn },
    g.createElement(
      r.Root,
      {
        rootRef: t.animate ? ft : void 0,
        className: Fn,
        style: In,
        dir: t.dir,
        id: t.id,
        lang: t.lang ?? i.code,
        nonce: t.nonce,
        title: t.title,
        role: t.role,
        'aria-label': t['aria-label'],
        'aria-labelledby': t['aria-labelledby'],
        ...Bn,
      },
      g.createElement(
        r.Months,
        { className: c[y.Months], style: f == null ? void 0 : f[y.Months] },
        !t.hideNavigation &&
          !l &&
          g.createElement(r.Nav, {
            'data-animated-nav': t.animate ? 'true' : void 0,
            className: c[y.Nav],
            style: f == null ? void 0 : f[y.Nav],
            'aria-label': ct(),
            onPreviousClick: ze,
            onNextClick: $e,
            previousMonth: K,
            nextMonth: Z,
          }),
        ge.map((W, x) => {
          const N = t.reverseMonths ? ge.length - 1 - x : x
          return g.createElement(
            r.Month,
            {
              'data-animated-month': t.animate ? 'true' : void 0,
              className: c[y.Month],
              style: f == null ? void 0 : f[y.Month],
              key: x,
              displayIndex: x,
              calendarMonth: W,
            },
            l === 'around' &&
              !t.hideNavigation &&
              x === 0 &&
              g.createElement(
                r.PreviousMonthButton,
                {
                  type: 'button',
                  className: c[y.PreviousMonthButton],
                  style: f == null ? void 0 : f[y.PreviousMonthButton],
                  tabIndex: K ? void 0 : -1,
                  'aria-disabled': K ? void 0 : !0,
                  'aria-label': kn(K),
                  onClick: ze,
                  'data-animated-button': t.animate ? 'true' : void 0,
                },
                g.createElement(r.Chevron, {
                  disabled: K ? void 0 : !0,
                  className: c[y.Chevron],
                  style: f == null ? void 0 : f[y.Chevron],
                  orientation: t.dir === 'rtl' ? 'right' : 'left',
                }),
              ),
            g.createElement(
              r.MonthCaption,
              {
                'data-animated-caption': t.animate ? 'true' : void 0,
                className: c[y.MonthCaption],
                style: f == null ? void 0 : f[y.MonthCaption],
                calendarMonth: W,
                displayIndex: x,
              },
              u != null && u.startsWith('dropdown')
                ? g.createElement(
                    r.DropdownNav,
                    { className: c[y.Dropdowns], style: f == null ? void 0 : f[y.Dropdowns] },
                    (() => {
                      const q =
                          u === 'dropdown' || u === 'dropdown-months'
                            ? g.createElement(r.MonthsDropdown, {
                                key: 'month',
                                className: c[y.MonthsDropdown],
                                'aria-label': Mn(),
                                disabled: !!t.disableNavigation,
                                onChange: _n(W.date, N),
                                options: go(W.date, He, Ae, a, s),
                                style: dt(y.MonthsDropdown),
                                value: s.getMonth(W.date),
                              })
                            : g.createElement('span', { key: 'month' }, F(W.date, s)),
                        P =
                          u === 'dropdown' || u === 'dropdown-years'
                            ? g.createElement(r.YearsDropdown, {
                                key: 'year',
                                className: c[y.YearsDropdown],
                                'aria-label': Sn(s.options),
                                disabled: !!t.disableNavigation,
                                onChange: En(W.date, N),
                                options: Mo(He, Ae, a, s, !!t.reverseYears),
                                style: dt(y.YearsDropdown),
                                value: s.getYear(W.date),
                              })
                            : g.createElement('span', { key: 'year' }, j(W.date, s))
                      return s.getMonthYearOrder() === 'year-first' ? [P, q] : [q, P]
                    })(),
                    g.createElement(
                      'span',
                      {
                        role: 'status',
                        'aria-live': 'polite',
                        style: {
                          border: 0,
                          clip: 'rect(0 0 0 0)',
                          height: '1px',
                          margin: '-1px',
                          overflow: 'hidden',
                          padding: 0,
                          position: 'absolute',
                          width: '1px',
                          whiteSpace: 'nowrap',
                          wordWrap: 'normal',
                        },
                      },
                      O(W.date, s.options, s),
                    ),
                  )
                : g.createElement(
                    r.CaptionLabel,
                    {
                      className: c[y.CaptionLabel],
                      style: f == null ? void 0 : f[y.CaptionLabel],
                      role: 'status',
                      'aria-live': 'polite',
                    },
                    O(W.date, s.options, s),
                  ),
            ),
            l === 'around' &&
              !t.hideNavigation &&
              x === h - 1 &&
              g.createElement(
                r.NextMonthButton,
                {
                  type: 'button',
                  className: c[y.NextMonthButton],
                  style: f == null ? void 0 : f[y.NextMonthButton],
                  tabIndex: Z ? void 0 : -1,
                  'aria-disabled': Z ? void 0 : !0,
                  'aria-label': Dn(Z),
                  onClick: $e,
                  'data-animated-button': t.animate ? 'true' : void 0,
                },
                g.createElement(r.Chevron, {
                  disabled: Z ? void 0 : !0,
                  className: c[y.Chevron],
                  style: f == null ? void 0 : f[y.Chevron],
                  orientation: t.dir === 'rtl' ? 'left' : 'right',
                }),
              ),
            x === h - 1 &&
              l === 'after' &&
              !t.hideNavigation &&
              g.createElement(r.Nav, {
                'data-animated-nav': t.animate ? 'true' : void 0,
                className: c[y.Nav],
                style: f == null ? void 0 : f[y.Nav],
                'aria-label': ct(),
                onPreviousClick: ze,
                onNextClick: $e,
                previousMonth: K,
                nextMonth: Z,
              }),
            g.createElement(
              r.MonthGrid,
              {
                role: 'grid',
                'aria-multiselectable': d === 'multiple' || d === 'range',
                'aria-label': wn(W.date, s.options, s) || void 0,
                className: c[y.MonthGrid],
                style: f == null ? void 0 : f[y.MonthGrid],
              },
              !t.hideWeekdays &&
                g.createElement(
                  r.Weekdays,
                  {
                    'data-animated-weekdays': t.animate ? 'true' : void 0,
                    className: c[y.Weekdays],
                    style: f == null ? void 0 : f[y.Weekdays],
                  },
                  M &&
                    g.createElement(
                      r.WeekNumberHeader,
                      {
                        'aria-label': Wn(s.options),
                        className: c[y.WeekNumberHeader],
                        style: f == null ? void 0 : f[y.WeekNumberHeader],
                        scope: 'col',
                      },
                      z(),
                    ),
                  Nn.map((q) =>
                    g.createElement(
                      r.Weekday,
                      {
                        'aria-label': vn(q, s.options, s),
                        className: c[y.Weekday],
                        key: String(q),
                        style: f == null ? void 0 : f[y.Weekday],
                        scope: 'col',
                      },
                      V(q, s.options, s),
                    ),
                  ),
                ),
              g.createElement(
                r.Weeks,
                {
                  'data-animated-weeks': t.animate ? 'true' : void 0,
                  className: c[y.Weeks],
                  style: f == null ? void 0 : f[y.Weeks],
                },
                W.weeks.map((q) =>
                  g.createElement(
                    r.Week,
                    {
                      className: c[y.Week],
                      key: q.weekNumber,
                      style: f == null ? void 0 : f[y.Week],
                      week: q,
                    },
                    M &&
                      g.createElement(
                        r.WeekNumber,
                        {
                          week: q,
                          style: f == null ? void 0 : f[y.WeekNumber],
                          'aria-label': On(q.weekNumber, { locale: i }),
                          className: c[y.WeekNumber],
                          scope: 'row',
                          role: 'rowheader',
                        },
                        I(q.weekNumber, s),
                      ),
                    q.days.map((P) => {
                      const { date: ee } = P,
                        T = qe(P)
                      if (
                        ((T[H.focused] = !T.hidden && !!(pe != null && pe.isEqualTo(P))),
                        (T[L.selected] = (be == null ? void 0 : be(ee)) || T.selected),
                        Be(xe))
                      ) {
                        const { from: Ge, to: Re } = xe
                        ;((T[L.range_start] = !!(Ge && Re && s.isSameDay(ee, Ge))),
                          (T[L.range_end] = !!(Ge && Re && s.isSameDay(ee, Re))),
                          (T[L.range_middle] = ie(xe, ee, !0, s)))
                      }
                      const Hn = bo(T, f, t.modifiersStyles),
                        An = eo(T, c, t.modifiersClassNames),
                        qn = !ut && !T.hidden ? bn(ee, T, s.options, s) : void 0
                      return g.createElement(
                        r.Day,
                        {
                          key: `${P.isoDate}_${P.displayMonthId}`,
                          day: P,
                          modifiers: T,
                          className: An.join(' '),
                          style: Hn,
                          role: 'gridcell',
                          'aria-selected': T.selected || void 0,
                          'aria-label': qn,
                          'data-day': P.isoDate,
                          'data-month': P.outside ? P.dateMonthId : void 0,
                          'data-selected': T.selected || void 0,
                          'data-disabled': T.disabled || void 0,
                          'data-hidden': T.hidden || void 0,
                          'data-outside': P.outside || void 0,
                          'data-focused': T.focused || void 0,
                          'data-today': T.today || void 0,
                        },
                        !T.hidden && ut
                          ? g.createElement(
                              r.DayButton,
                              {
                                className: c[y.DayButton],
                                style: f == null ? void 0 : f[y.DayButton],
                                type: 'button',
                                day: P,
                                modifiers: T,
                                disabled: (!T.focused && T.disabled) || void 0,
                                'aria-disabled': (T.focused && T.disabled) || void 0,
                                tabIndex: yn(P) ? 0 : -1,
                                'aria-label': gn(ee, T, s.options, s),
                                onClick: Cn(P, T),
                                onBlur: pn(P, T),
                                onFocus: xn(P, T),
                                onKeyDown: Tn(P, T),
                                onMouseEnter: Yn(P, T),
                                onMouseLeave: Pn(P, T),
                              },
                              Y(ee, s.options, s),
                            )
                          : !T.hidden && Y(P.date, s.options, s),
                      )
                    }),
                  ),
                ),
              ),
            ),
          )
        }),
      ),
      t.footer &&
        g.createElement(
          r.Footer,
          {
            className: c[y.Footer],
            style: f == null ? void 0 : f[y.Footer],
            role: 'status',
            'aria-live': 'polite',
          },
          t.footer,
        ),
    ),
  )
}
function Je({ className: e, classNames: t, components: n, showOutsideDays: r = !0, ...a }) {
  const o = tn()
  return $.jsx(Go, {
    className: _('p-3', e),
    classNames: {
      ...o,
      root: _('w-fit', o.root),
      months: _('flex flex-col gap-4 sm:flex-row', o.months),
      month: _('space-y-4', o.month),
      month_caption: _('relative flex items-center justify-center px-8 pt-1', o.month_caption),
      caption_label: _('text-sm font-medium', o.caption_label),
      nav: _('flex items-center gap-1', o.nav),
      button_previous: _(
        ht({ variant: 'outline', size: 'icon' }),
        'absolute left-0 size-7 rounded-[var(--control-radius-sm)] bg-transparent p-0 opacity-80 hover:bg-accent hover:text-accent-foreground hover:opacity-100',
        o.button_previous,
      ),
      button_next: _(
        ht({ variant: 'outline', size: 'icon' }),
        'absolute right-0 size-7 rounded-[var(--control-radius-sm)] bg-transparent p-0 opacity-80 hover:bg-accent hover:text-accent-foreground hover:opacity-100',
        o.button_next,
      ),
      chevron: _('size-4', o.chevron),
      dropdowns: _('flex items-center gap-2', o.dropdowns),
      dropdown_root: _('relative', o.dropdown_root),
      dropdown: _(
        'h-8 rounded-[var(--control-radius-sm)] border border-input bg-card px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        o.dropdown,
      ),
      month_grid: _('w-full border-collapse space-y-1', o.month_grid),
      weekdays: _('flex', o.weekdays),
      weekday: _('w-9 text-[11px] font-medium text-muted-foreground', o.weekday),
      week: _('mt-2 flex w-full', o.week),
      day: _('h-9 w-9 p-0 text-center text-sm', o.day),
      day_button: _(
        'size-9 rounded-[var(--control-radius-sm)] bg-transparent p-0 font-normal transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        o.day_button,
      ),
      selected: _(
        '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:hover]:bg-primary [&>button:hover]:text-primary-foreground [&>button:focus]:bg-primary [&>button:focus]:text-primary-foreground',
        o.selected,
      ),
      today: _('font-semibold text-primary', o.today),
      outside: _('text-muted-foreground opacity-50', o.outside),
      disabled: _('text-muted-foreground opacity-40', o.disabled),
      hidden: _('invisible', o.hidden),
      range_start: _(
        'rounded-l-[var(--control-radius-sm)] rounded-r-none bg-accent [&>button]:rounded-l-[var(--control-radius-sm)] [&>button]:rounded-r-none [&>button]:bg-primary [&>button]:text-primary-foreground',
        o.range_start,
      ),
      range_end: _(
        'rounded-r-[var(--control-radius-sm)] rounded-l-none bg-accent [&>button]:rounded-r-[var(--control-radius-sm)] [&>button]:rounded-l-none [&>button]:bg-primary [&>button]:text-primary-foreground',
        o.range_end,
      ),
      range_middle: _(
        'rounded-none bg-accent text-accent-foreground [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-foreground',
        o.range_middle,
      ),
      ...t,
    },
    components: {
      Chevron: ({ orientation: s = 'right', className: i, ...c }) =>
        s === 'left'
          ? $.jsx(Kn, { className: _('size-4', i), ...c })
          : $.jsx(Jn, { className: _('size-4', i), ...c }),
      ...n,
    },
    showOutsideDays: r,
    ...a,
  })
}
Je.__docgenInfo = {
  description: '',
  methods: [],
  displayName: 'Calendar',
  props: { showOutsideDays: { defaultValue: { value: 'true', computed: !1 }, required: !1 } },
}
const Ro = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
function Ee(e) {
  return e ? Ro.format(e) : ''
}
function Vo(e) {
  return e != null && e.from
    ? e.to
      ? `${Ee(e.from)} - ${Ee(e.to)}`
      : `${Ee(e.from)} - 结束日期`
    : ''
}
function Ce(e) {
  const {
      className: t,
      calendarClassName: n,
      placeholder: r,
      disabled: a = !1,
      readOnly: o = !1,
      disabledDates: s,
      clearable: i = !0,
      defaultMonth: c,
      startMonth: u,
      endMonth: d,
      captionLayout: l = 'label',
    } = e,
    h = e.mode === 'range',
    m = Object.prototype.hasOwnProperty.call(e, 'value'),
    k = a || o,
    [v, D] = p.useState(!1),
    [C, w] = p.useState(e.mode === 'range' ? void 0 : e.defaultValue),
    [b, S] = p.useState(e.mode === 'range' ? e.defaultValue : void 0),
    M = h ? void 0 : m ? e.value : C,
    f = h ? (m ? e.value : b) : void 0,
    O = h ? !!((f != null && f.from) || (f != null && f.to)) : !!M,
    Y = h ? Vo(f) || r || '选择日期范围' : Ee(M) || r || '选择日期',
    F = c ?? (h ? ((f == null ? void 0 : f.from) ?? new Date()) : (M ?? new Date())),
    I = p.useCallback(
      (j) => {
        var A
        ;(m || w(j), h || (A = e.onChange) == null || A.call(e, j), j && D(!1))
      },
      [m, h, e],
    ),
    z = p.useCallback(
      (j) => {
        var A
        ;(m || S(j),
          h && ((A = e.onChange) == null || A.call(e, j)),
          j != null && j.from && j.to && D(!1))
      },
      [m, h, e],
    ),
    V = p.useCallback(
      (j) => {
        var A, ae
        ;(j.preventDefault(),
          j.stopPropagation(),
          !k &&
            (h
              ? (m || S(void 0), (A = e.onChange) == null || A.call(e, void 0))
              : (m || w(void 0), (ae = e.onChange) == null || ae.call(e, void 0)),
            D(!1)))
      },
      [m, k, h, e],
    )
  return $.jsxs($n, {
    open: v,
    onOpenChange: D,
    children: [
      $.jsxs('div', {
        className: 'relative w-full',
        children: [
          $.jsx(Gn, {
            asChild: !0,
            children: $.jsxs('button', {
              className: _(
                zn,
                'justify-start py-1.5 text-left font-normal',
                !O && 'text-muted-foreground',
                k && '[&_svg]:text-[color:var(--text-disabled)]',
                O && i && 'pr-10',
                t,
              ),
              'aria-readonly': o || void 0,
              'data-readonly': o ? 'true' : void 0,
              disabled: k,
              type: 'button',
              children: [
                $.jsx(Xn, {
                  'aria-hidden': 'true',
                  className: 'size-4 shrink-0 text-muted-foreground',
                }),
                $.jsx('span', { className: 'truncate', children: Y }),
              ],
            }),
          }),
          O && i
            ? $.jsx('button', {
                'aria-label': '清空日期',
                className:
                  'absolute top-1/2 right-3 inline-flex size-4 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                disabled: k,
                onClick: V,
                type: 'button',
                children: $.jsx(Vn, { className: 'size-3.5' }),
              })
            : null,
        ],
      }),
      $.jsx(Rn, {
        align: 'start',
        className: 'w-auto p-0',
        sideOffset: 4,
        children: h
          ? $.jsx(Je, {
              captionLayout: l,
              className: n,
              defaultMonth: F,
              disabled: s,
              excludeDisabled: !0,
              mode: 'range',
              numberOfMonths: 2,
              resetOnSelect: !0,
              endMonth: d,
              selected: f,
              startMonth: u,
              onSelect: z,
            })
          : $.jsx(Je, {
              captionLayout: l,
              className: n,
              defaultMonth: F,
              disabled: s,
              endMonth: d,
              mode: 'single',
              selected: M,
              startMonth: u,
              onSelect: I,
            }),
      }),
    ],
  })
}
Ce.__docgenInfo = { description: '', methods: [], displayName: 'DatePicker' }
const ls = {
    title: 'Components/DatePicker',
    component: Ce,
    parameters: {
      docs: { description: { component: '基础日期选择控件，支持单日和区间两种模式。' } },
    },
  },
  Ye = {
    render: () => {
      const [e, t] = p.useState(new Date('2026-06-02'))
      return $.jsx('div', {
        className: 'w-72',
        children: $.jsx(Ce, { placeholder: '选择拍摄日期', value: e, onChange: t }),
      })
    },
  },
  Pe = {
    render: () => {
      const [e, t] = p.useState({ from: new Date('2026-06-01'), to: new Date('2026-06-07') })
      return $.jsx('div', {
        className: 'w-80',
        children: $.jsx(Ce, {
          mode: 'range',
          placeholder: '选择经营时间范围',
          value: e,
          onChange: t,
        }),
      })
    },
  },
  _e = {
    render: () =>
      $.jsx('div', {
        className: 'w-72',
        children: $.jsx(Ce, {
          placeholder: '选择可预约日期',
          disabledDates: [{ dayOfWeek: [0] }, { before: new Date('2026-06-03') }],
        }),
      }),
  }
var xt, pt, Tt
Ye.parameters = {
  ...Ye.parameters,
  docs: {
    ...((xt = Ye.parameters) == null ? void 0 : xt.docs),
    source: {
      originalSource: `{
  render: () => {
    const [value, setValue] = useState<Date | undefined>(new Date('2026-06-02'));
    return <div className="w-72">
        <DatePicker placeholder="选择拍摄日期" value={value} onChange={setValue} />
      </div>;
  }
}`,
      ...((Tt = (pt = Ye.parameters) == null ? void 0 : pt.docs) == null ? void 0 : Tt.source),
    },
  },
}
var Yt, Pt, _t
Pe.parameters = {
  ...Pe.parameters,
  docs: {
    ...((Yt = Pe.parameters) == null ? void 0 : Yt.docs),
    source: {
      originalSource: `{
  render: () => {
    const [value, setValue] = useState<DateRange | undefined>({
      from: new Date('2026-06-01'),
      to: new Date('2026-06-07')
    });
    return <div className="w-80">
        <DatePicker mode="range" placeholder="选择经营时间范围" value={value} onChange={setValue} />
      </div>;
  }
}`,
      ...((_t = (Pt = Pe.parameters) == null ? void 0 : Pt.docs) == null ? void 0 : _t.source),
    },
  },
}
var Et, Ft, It
_e.parameters = {
  ..._e.parameters,
  docs: {
    ...((Et = _e.parameters) == null ? void 0 : Et.docs),
    source: {
      originalSource: `{
  render: () => <div className="w-72">
      <DatePicker placeholder="选择可预约日期" disabledDates={[{
      dayOfWeek: [0]
    }, {
      before: new Date('2026-06-03')
    }]} />
    </div>
}`,
      ...((It = (Ft = _e.parameters) == null ? void 0 : Ft.docs) == null ? void 0 : It.source),
    },
  },
}
const hs = ['SingleDate', 'DateRangePicker', 'WithDisabledDates']
export {
  Pe as DateRangePicker,
  Ye as SingleDate,
  _e as WithDisabledDates,
  hs as __namedExportsOrder,
  ls as default,
}

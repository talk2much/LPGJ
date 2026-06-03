import './_commonjsHelpers-Cpj98o6Y.js'
import { B as P } from './button-BmWBzknI.js'
import { c as _e } from './createLucideIcon-B2YOiVMc.js'
import { a as Pe, R as be, A as je, c as re, C as we } from './index-B-a4IuIt.js'
import './index-Bvak3XBe.js'
import { u as ye } from './index-BzdF6lRV.js'
import './index-CPyqUwFc.js'
import { a as Te, u as he, g as ve, c as w, P as xe } from './index-CaLkuQvn.js'
import { D as Ce, P as ge } from './index-D7IwHnCp.js'
import { P as ne } from './index-DK9epJZT.js'
import './index-DVpKUQ5E.js'
import { r as i } from './index-pP6CS22B.js'
import { R as Ee } from './index-vd5K4Wst.js'
import { u as oe } from './index-x8NkB57A.js'
import { j as o } from './jsx-runtime-Z5uAzocK.js'
import { c as Re } from './utils-DCADjnpI.js'

/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ne = [
    ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
    ['path', { d: 'M12 16v-4', key: '1dtifu' }],
    ['path', { d: 'M12 8h.01', key: 'e9boi3' }],
  ],
  se = _e('info', Ne)
var [M] = Te('Tooltip', [re]),
  S = re(),
  ie = 'TooltipProvider',
  ke = 700,
  B = 'tooltip.open',
  [De, z] = M(ie),
  ae = (t) => {
    const {
        __scopeTooltip: r,
        delayDuration: e = ke,
        skipDelayDuration: n = 300,
        disableHoverableContent: s = !1,
        children: l,
      } = t,
      c = i.useRef(!0),
      m = i.useRef(!1),
      a = i.useRef(0)
    return (
      i.useEffect(() => {
        const p = a.current
        return () => window.clearTimeout(p)
      }, []),
      o.jsx(De, {
        scope: r,
        isOpenDelayedRef: c,
        delayDuration: e,
        onOpen: i.useCallback(() => {
          ;(window.clearTimeout(a.current), (c.current = !1))
        }, []),
        onClose: i.useCallback(() => {
          ;(window.clearTimeout(a.current),
            (a.current = window.setTimeout(() => (c.current = !0), n)))
        }, [n]),
        isPointerInTransitRef: m,
        onPointerInTransitChange: i.useCallback((p) => {
          m.current = p
        }, []),
        disableHoverableContent: s,
        children: l,
      })
    )
  }
ae.displayName = ie
var k = 'Tooltip',
  [Oe, D] = M(k),
  le = (t) => {
    const {
        __scopeTooltip: r,
        children: e,
        open: n,
        defaultOpen: s,
        onOpenChange: l,
        disableHoverableContent: c,
        delayDuration: m,
      } = t,
      a = z(k, t.__scopeTooltip),
      p = S(r),
      [d, f] = i.useState(null),
      h = ye(),
      u = i.useRef(0),
      x = c ?? a.disableHoverableContent,
      v = m ?? a.delayDuration,
      T = i.useRef(!1),
      [y, g] = he({
        prop: n,
        defaultProp: s ?? !1,
        onChange: ($) => {
          ;($ ? (a.onOpen(), document.dispatchEvent(new CustomEvent(B))) : a.onClose(),
            l == null || l($))
        },
        caller: k,
      }),
      R = i.useMemo(() => (y ? (T.current ? 'delayed-open' : 'instant-open') : 'closed'), [y]),
      _ = i.useCallback(() => {
        ;(window.clearTimeout(u.current), (u.current = 0), (T.current = !1), g(!0))
      }, [g]),
      N = i.useCallback(() => {
        ;(window.clearTimeout(u.current), (u.current = 0), g(!1))
      }, [g]),
      G = i.useCallback(() => {
        ;(window.clearTimeout(u.current),
          (u.current = window.setTimeout(() => {
            ;((T.current = !0), g(!0), (u.current = 0))
          }, v)))
      }, [v, g])
    return (
      i.useEffect(
        () => () => {
          u.current && (window.clearTimeout(u.current), (u.current = 0))
        },
        [],
      ),
      o.jsx(be, {
        ...p,
        children: o.jsx(Oe, {
          scope: r,
          contentId: h,
          open: y,
          stateAttribute: R,
          trigger: d,
          onTriggerChange: f,
          onTriggerEnter: i.useCallback(() => {
            a.isOpenDelayedRef.current ? G() : _()
          }, [a.isOpenDelayedRef, G, _]),
          onTriggerLeave: i.useCallback(() => {
            x ? N() : (window.clearTimeout(u.current), (u.current = 0))
          }, [N, x]),
          onOpen: _,
          onClose: N,
          disableHoverableContent: x,
          children: e,
        }),
      })
    )
  }
le.displayName = k
var H = 'TooltipTrigger',
  ce = i.forwardRef((t, r) => {
    const { __scopeTooltip: e, ...n } = t,
      s = D(H, e),
      l = z(H, e),
      c = S(e),
      m = i.useRef(null),
      a = oe(r, m, s.onTriggerChange),
      p = i.useRef(!1),
      d = i.useRef(!1),
      f = i.useCallback(() => (p.current = !1), [])
    return (
      i.useEffect(() => () => document.removeEventListener('pointerup', f), [f]),
      o.jsx(je, {
        asChild: !0,
        ...c,
        children: o.jsx(xe.button, {
          'aria-describedby': s.open ? s.contentId : void 0,
          'data-state': s.stateAttribute,
          ...n,
          ref: a,
          onPointerMove: w(t.onPointerMove, (h) => {
            h.pointerType !== 'touch' &&
              !d.current &&
              !l.isPointerInTransitRef.current &&
              (s.onTriggerEnter(), (d.current = !0))
          }),
          onPointerLeave: w(t.onPointerLeave, () => {
            ;(s.onTriggerLeave(), (d.current = !1))
          }),
          onPointerDown: w(t.onPointerDown, () => {
            ;(s.open && s.onClose(),
              (p.current = !0),
              document.addEventListener('pointerup', f, { once: !0 }))
          }),
          onFocus: w(t.onFocus, () => {
            p.current || s.onOpen()
          }),
          onBlur: w(t.onBlur, s.onClose),
          onClick: w(t.onClick, s.onClose),
        }),
      })
    )
  })
ce.displayName = H
var F = 'TooltipPortal',
  [Le, Ae] = M(F, { forceMount: void 0 }),
  de = (t) => {
    const { __scopeTooltip: r, forceMount: e, children: n, container: s } = t,
      l = D(F, r)
    return o.jsx(Le, {
      scope: r,
      forceMount: e,
      children: o.jsx(ne, {
        present: e || l.open,
        children: o.jsx(ge, { asChild: !0, container: s, children: n }),
      }),
    })
  }
de.displayName = F
var E = 'TooltipContent',
  ue = i.forwardRef((t, r) => {
    const e = Ae(E, t.__scopeTooltip),
      { forceMount: n = e.forceMount, side: s = 'top', ...l } = t,
      c = D(E, t.__scopeTooltip)
    return o.jsx(ne, {
      present: n || c.open,
      children: c.disableHoverableContent
        ? o.jsx(pe, { side: s, ...l, ref: r })
        : o.jsx(Ie, { side: s, ...l, ref: r }),
    })
  }),
  Ie = i.forwardRef((t, r) => {
    const e = D(E, t.__scopeTooltip),
      n = z(E, t.__scopeTooltip),
      s = i.useRef(null),
      l = oe(r, s),
      [c, m] = i.useState(null),
      { trigger: a, onClose: p } = e,
      d = s.current,
      { onPointerInTransitChange: f } = n,
      h = i.useCallback(() => {
        ;(m(null), f(!1))
      }, [f]),
      u = i.useCallback(
        (x, v) => {
          const T = x.currentTarget,
            y = { x: x.clientX, y: x.clientY },
            g = ze(y, T.getBoundingClientRect()),
            R = Fe(y, g),
            _ = Ge(v.getBoundingClientRect()),
            N = Ve([...R, ..._])
          ;(m(N), f(!0))
        },
        [f],
      )
    return (
      i.useEffect(() => () => h(), [h]),
      i.useEffect(() => {
        if (a && d) {
          const x = (T) => u(T, d),
            v = (T) => u(T, a)
          return (
            a.addEventListener('pointerleave', x),
            d.addEventListener('pointerleave', v),
            () => {
              ;(a.removeEventListener('pointerleave', x), d.removeEventListener('pointerleave', v))
            }
          )
        }
      }, [a, d, u, h]),
      i.useEffect(() => {
        if (c) {
          const x = (v) => {
            const T = v.target,
              y = { x: v.clientX, y: v.clientY },
              g = (a == null ? void 0 : a.contains(T)) || (d == null ? void 0 : d.contains(T)),
              R = !$e(y, c)
            g ? h() : R && (h(), p())
          }
          return (
            document.addEventListener('pointermove', x),
            () => document.removeEventListener('pointermove', x)
          )
        }
      }, [a, d, c, p, h]),
      o.jsx(pe, { ...t, ref: l })
    )
  }),
  [Me, Se] = M(k, { isInside: !1 }),
  Be = ve('TooltipContent'),
  pe = i.forwardRef((t, r) => {
    const {
        __scopeTooltip: e,
        children: n,
        'aria-label': s,
        onEscapeKeyDown: l,
        onPointerDownOutside: c,
        ...m
      } = t,
      a = D(E, e),
      p = S(e),
      { onClose: d } = a
    return (
      i.useEffect(
        () => (document.addEventListener(B, d), () => document.removeEventListener(B, d)),
        [d],
      ),
      i.useEffect(() => {
        if (a.trigger) {
          const f = (h) => {
            const u = h.target
            u != null && u.contains(a.trigger) && d()
          }
          return (
            window.addEventListener('scroll', f, { capture: !0 }),
            () => window.removeEventListener('scroll', f, { capture: !0 })
          )
        }
      }, [a.trigger, d]),
      o.jsx(Ce, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: l,
        onPointerDownOutside: c,
        onFocusOutside: (f) => f.preventDefault(),
        onDismiss: d,
        children: o.jsxs(we, {
          'data-state': a.stateAttribute,
          ...p,
          ...m,
          ref: r,
          style: {
            ...m.style,
            '--radix-tooltip-content-transform-origin': 'var(--radix-popper-transform-origin)',
            '--radix-tooltip-content-available-width': 'var(--radix-popper-available-width)',
            '--radix-tooltip-content-available-height': 'var(--radix-popper-available-height)',
            '--radix-tooltip-trigger-width': 'var(--radix-popper-anchor-width)',
            '--radix-tooltip-trigger-height': 'var(--radix-popper-anchor-height)',
          },
          children: [
            o.jsx(Be, { children: n }),
            o.jsx(Me, {
              scope: e,
              isInside: !0,
              children: o.jsx(Ee, { id: a.contentId, role: 'tooltip', children: s || n }),
            }),
          ],
        }),
      })
    )
  })
ue.displayName = E
var fe = 'TooltipArrow',
  He = i.forwardRef((t, r) => {
    const { __scopeTooltip: e, ...n } = t,
      s = S(e)
    return Se(fe, e).isInside ? null : o.jsx(Pe, { ...s, ...n, ref: r })
  })
He.displayName = fe
function ze(t, r) {
  const e = Math.abs(r.top - t.y),
    n = Math.abs(r.bottom - t.y),
    s = Math.abs(r.right - t.x),
    l = Math.abs(r.left - t.x)
  switch (Math.min(e, n, s, l)) {
    case l:
      return 'left'
    case s:
      return 'right'
    case e:
      return 'top'
    case n:
      return 'bottom'
    default:
      throw new Error('unreachable')
  }
}
function Fe(t, r, e = 5) {
  const n = []
  switch (r) {
    case 'top':
      n.push({ x: t.x - e, y: t.y + e }, { x: t.x + e, y: t.y + e })
      break
    case 'bottom':
      n.push({ x: t.x - e, y: t.y - e }, { x: t.x + e, y: t.y - e })
      break
    case 'left':
      n.push({ x: t.x + e, y: t.y - e }, { x: t.x + e, y: t.y + e })
      break
    case 'right':
      n.push({ x: t.x - e, y: t.y - e }, { x: t.x - e, y: t.y + e })
      break
  }
  return n
}
function Ge(t) {
  const { top: r, right: e, bottom: n, left: s } = t
  return [
    { x: s, y: r },
    { x: e, y: r },
    { x: e, y: n },
    { x: s, y: n },
  ]
}
function $e(t, r) {
  const { x: e, y: n } = t
  let s = !1
  for (let l = 0, c = r.length - 1; l < r.length; c = l++) {
    const m = r[l],
      a = r[c],
      p = m.x,
      d = m.y,
      f = a.x,
      h = a.y
    d > n != h > n && e < ((f - p) * (n - d)) / (h - d) + p && (s = !s)
  }
  return s
}
function Ve(t) {
  const r = t.slice()
  return (
    r.sort((e, n) => (e.x < n.x ? -1 : e.x > n.x ? 1 : e.y < n.y ? -1 : e.y > n.y ? 1 : 0)),
    qe(r)
  )
}
function qe(t) {
  if (t.length <= 1) return t.slice()
  const r = []
  for (let n = 0; n < t.length; n++) {
    const s = t[n]
    for (; r.length >= 2; ) {
      const l = r[r.length - 1],
        c = r[r.length - 2]
      if ((l.x - c.x) * (s.y - c.y) >= (l.y - c.y) * (s.x - c.x)) r.pop()
      else break
    }
    r.push(s)
  }
  r.pop()
  const e = []
  for (let n = t.length - 1; n >= 0; n--) {
    const s = t[n]
    for (; e.length >= 2; ) {
      const l = e[e.length - 1],
        c = e[e.length - 2]
      if ((l.x - c.x) * (s.y - c.y) >= (l.y - c.y) * (s.x - c.x)) e.pop()
      else break
    }
    e.push(s)
  }
  return (
    e.pop(),
    r.length === 1 && e.length === 1 && r[0].x === e[0].x && r[0].y === e[0].y ? r : r.concat(e)
  )
}
var Ke = ae,
  Ue = le,
  Ye = ce,
  Xe = de,
  me = ue
const We = Ke,
  b = Ue,
  j = Ye,
  C = i.forwardRef(({ className: t, sideOffset: r = 4, ...e }, n) =>
    o.jsx(Xe, {
      children: o.jsx(me, {
        className: Re(
          'z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
          t,
        ),
        ref: n,
        sideOffset: r,
        ...e,
      }),
    }),
  )
C.displayName = me.displayName
C.__docgenInfo = {
  description: '',
  methods: [],
  props: { sideOffset: { defaultValue: { value: '4', computed: !1 }, required: !1 } },
}
const ft = {
    title: 'Components/Tooltip',
    component: C,
    parameters: {
      docs: {
        description: {
          component:
            '基础提示浮层，交互和动画参考 shadcn/ui 的 Tooltip，用于 hover 或键盘 focus 时展示短说明。',
        },
      },
    },
    decorators: [
      (t) =>
        o.jsx(We, {
          children: o.jsx('div', {
            className: 'flex min-h-32 items-center justify-center p-8',
            children: o.jsx(t, {}),
          }),
        }),
    ],
  },
  O = {
    render: () =>
      o.jsxs(b, {
        children: [
          o.jsx(j, {
            asChild: !0,
            children: o.jsx(P, { variant: 'outline', children: '悬停查看说明' }),
          }),
          o.jsx(C, { children: '仅管理员可修改结算规则' }),
        ],
      }),
  },
  L = {
    render: () =>
      o.jsxs('div', {
        className: 'grid grid-cols-3 gap-4',
        children: [
          o.jsx('div', {}),
          o.jsxs(b, {
            children: [
              o.jsx(j, {
                asChild: !0,
                children: o.jsx(P, { variant: 'outline', children: '上方' }),
              }),
              o.jsx(C, { side: 'top', children: '顶部提示' }),
            ],
          }),
          o.jsx('div', {}),
          o.jsxs(b, {
            children: [
              o.jsx(j, {
                asChild: !0,
                children: o.jsx(P, { variant: 'outline', children: '左侧' }),
              }),
              o.jsx(C, { side: 'left', children: '左侧提示' }),
            ],
          }),
          o.jsx('div', {
            className: 'flex items-center justify-center',
            children: o.jsx('span', {
              className:
                'inline-flex size-9 items-center justify-center rounded-full border bg-background',
              children: o.jsx(se, { className: 'size-4 text-muted-foreground' }),
            }),
          }),
          o.jsxs(b, {
            children: [
              o.jsx(j, {
                asChild: !0,
                children: o.jsx(P, { variant: 'outline', children: '右侧' }),
              }),
              o.jsx(C, { side: 'right', children: '右侧提示' }),
            ],
          }),
          o.jsx('div', {}),
          o.jsxs(b, {
            children: [
              o.jsx(j, {
                asChild: !0,
                children: o.jsx(P, { variant: 'outline', children: '下方' }),
              }),
              o.jsx(C, { side: 'bottom', children: '底部提示' }),
            ],
          }),
          o.jsx('div', {}),
        ],
      }),
  },
  A = {
    render: () =>
      o.jsxs(b, {
        children: [
          o.jsx(j, {
            asChild: !0,
            children: o.jsx('span', {
              className: 'inline-flex',
              children: o.jsx(P, { disabled: !0, children: '提交审核' }),
            }),
          }),
          o.jsx(C, { children: '请先补齐客户手机号与拍摄档期' }),
        ],
      }),
  },
  I = {
    render: () =>
      o.jsxs(b, {
        children: [
          o.jsx(j, {
            asChild: !0,
            children: o.jsx('button', {
              className:
                'inline-flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              type: 'button',
              children: o.jsx(se, { className: 'size-4' }),
            }),
          }),
          o.jsx(C, { children: '支持 hover，也支持键盘 focus 触发' }),
        ],
      }),
  }
var V, q, K
O.parameters = {
  ...O.parameters,
  docs: {
    ...((V = O.parameters) == null ? void 0 : V.docs),
    source: {
      originalSource: `{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">悬停查看说明</Button>
      </TooltipTrigger>
      <TooltipContent>仅管理员可修改结算规则</TooltipContent>
    </Tooltip>
}`,
      ...((K = (q = O.parameters) == null ? void 0 : q.docs) == null ? void 0 : K.source),
    },
  },
}
var U, Y, X
L.parameters = {
  ...L.parameters,
  docs: {
    ...((U = L.parameters) == null ? void 0 : U.docs),
    source: {
      originalSource: `{
  render: () => <div className="grid grid-cols-3 gap-4">
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">上方</Button>
        </TooltipTrigger>
        <TooltipContent side="top">顶部提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">左侧</Button>
        </TooltipTrigger>
        <TooltipContent side="left">左侧提示</TooltipContent>
      </Tooltip>
      <div className="flex items-center justify-center">
        <span className="inline-flex size-9 items-center justify-center rounded-full border bg-background">
          <Info className="size-4 text-muted-foreground" />
        </span>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">右侧</Button>
        </TooltipTrigger>
        <TooltipContent side="right">右侧提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">下方</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">底部提示</TooltipContent>
      </Tooltip>
      <div />
    </div>
}`,
      ...((X = (Y = L.parameters) == null ? void 0 : Y.docs) == null ? void 0 : X.source),
    },
  },
}
var W, J, Q
A.parameters = {
  ...A.parameters,
  docs: {
    ...((W = A.parameters) == null ? void 0 : W.docs),
    source: {
      originalSource: `{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <Button disabled>提交审核</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>请先补齐客户手机号与拍摄档期</TooltipContent>
    </Tooltip>
}`,
      ...((Q = (J = A.parameters) == null ? void 0 : J.docs) == null ? void 0 : Q.source),
    },
  },
}
var Z, ee, te
I.parameters = {
  ...I.parameters,
  docs: {
    ...((Z = I.parameters) == null ? void 0 : Z.docs),
    source: {
      originalSource: `{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <button className="inline-flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" type="button">
          <Info className="size-4" />
        </button>
      </TooltipTrigger>
      <TooltipContent>
        支持 hover，也支持键盘 focus 触发
      </TooltipContent>
    </Tooltip>
}`,
      ...((te = (ee = I.parameters) == null ? void 0 : ee.docs) == null ? void 0 : te.source),
    },
  },
}
const mt = ['Playground', 'FourSides', 'DisabledReason', 'KeyboardFocus']
export {
  A as DisabledReason,
  L as FourSides,
  I as KeyboardFocus,
  O as Playground,
  mt as __namedExportsOrder,
  ft as default,
}

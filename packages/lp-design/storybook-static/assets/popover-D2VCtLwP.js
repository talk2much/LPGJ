import { R as K, u as U, F as W, h as q } from './Combination-ClsRP5_w.js'
import { R as B, C as J, a as Q, A as _, c as w } from './index-B-a4IuIt.js'
import { u as Z } from './index-BzdF6lRV.js'
import { P as A, b as G, u as L, c as P, a as z } from './index-CaLkuQvn.js'
import { P as H, D as V } from './index-D7IwHnCp.js'
import { P as b } from './index-DK9epJZT.js'
import { r as p } from './index-pP6CS22B.js'
import { u as O } from './index-x8NkB57A.js'
import { j as c } from './jsx-runtime-Z5uAzocK.js'
import { c as X } from './utils-DCADjnpI.js'

var C = 'Popover',
  [E] = z(C, [w]),
  m = w(),
  [Y, d] = E(C),
  j = (e) => {
    const {
        __scopePopover: n,
        children: t,
        open: a,
        defaultOpen: o,
        onOpenChange: r,
        modal: s = !1,
      } = e,
      i = m(n),
      l = p.useRef(null),
      [u, g] = p.useState(!1),
      [h, f] = L({ prop: a, defaultProp: o ?? !1, onChange: r, caller: C })
    return c.jsx(B, {
      ...i,
      children: c.jsx(Y, {
        scope: n,
        contentId: Z(),
        triggerRef: l,
        open: h,
        onOpenChange: f,
        onOpenToggle: p.useCallback(() => f((x) => !x), [f]),
        hasCustomAnchor: u,
        onCustomAnchorAdd: p.useCallback(() => g(!0), []),
        onCustomAnchorRemove: p.useCallback(() => g(!1), []),
        modal: s,
        children: t,
      }),
    })
  }
j.displayName = C
var N = 'PopoverAnchor',
  ee = p.forwardRef((e, n) => {
    const { __scopePopover: t, ...a } = e,
      o = d(N, t),
      r = m(t),
      { onCustomAnchorAdd: s, onCustomAnchorRemove: i } = o
    return (p.useEffect(() => (s(), () => i()), [s, i]), c.jsx(_, { ...r, ...a, ref: n }))
  })
ee.displayName = N
var F = 'PopoverTrigger',
  y = p.forwardRef((e, n) => {
    const { __scopePopover: t, ...a } = e,
      o = d(F, t),
      r = m(t),
      s = O(n, o.triggerRef),
      i = c.jsx(A.button, {
        type: 'button',
        'aria-haspopup': 'dialog',
        'aria-expanded': o.open,
        'aria-controls': o.contentId,
        'data-state': T(o.open),
        ...a,
        ref: s,
        onClick: P(e.onClick, o.onOpenToggle),
      })
    return o.hasCustomAnchor ? i : c.jsx(_, { asChild: !0, ...r, children: i })
  })
y.displayName = F
var R = 'PopoverPortal',
  [oe, te] = E(R, { forceMount: void 0 }),
  S = (e) => {
    const { __scopePopover: n, forceMount: t, children: a, container: o } = e,
      r = d(R, n)
    return c.jsx(oe, {
      scope: n,
      forceMount: t,
      children: c.jsx(b, {
        present: t || r.open,
        children: c.jsx(H, { asChild: !0, container: o, children: a }),
      }),
    })
  }
S.displayName = R
var v = 'PopoverContent',
  D = p.forwardRef((e, n) => {
    const t = te(v, e.__scopePopover),
      { forceMount: a = t.forceMount, ...o } = e,
      r = d(v, e.__scopePopover)
    return c.jsx(b, {
      present: a || r.open,
      children: r.modal ? c.jsx(ne, { ...o, ref: n }) : c.jsx(ae, { ...o, ref: n }),
    })
  })
D.displayName = v
var re = G('PopoverContent.RemoveScroll'),
  ne = p.forwardRef((e, n) => {
    const t = d(v, e.__scopePopover),
      a = p.useRef(null),
      o = O(n, a),
      r = p.useRef(!1)
    return (
      p.useEffect(() => {
        const s = a.current
        if (s) return q(s)
      }, []),
      c.jsx(K, {
        as: re,
        allowPinchZoom: !0,
        children: c.jsx(M, {
          ...e,
          ref: o,
          trapFocus: t.open,
          disableOutsidePointerEvents: !0,
          onCloseAutoFocus: P(e.onCloseAutoFocus, (s) => {
            var i
            ;(s.preventDefault(), r.current || (i = t.triggerRef.current) == null || i.focus())
          }),
          onPointerDownOutside: P(
            e.onPointerDownOutside,
            (s) => {
              const i = s.detail.originalEvent,
                l = i.button === 0 && i.ctrlKey === !0,
                u = i.button === 2 || l
              r.current = u
            },
            { checkForDefaultPrevented: !1 },
          ),
          onFocusOutside: P(e.onFocusOutside, (s) => s.preventDefault(), {
            checkForDefaultPrevented: !1,
          }),
        }),
      })
    )
  }),
  ae = p.forwardRef((e, n) => {
    const t = d(v, e.__scopePopover),
      a = p.useRef(!1),
      o = p.useRef(!1)
    return c.jsx(M, {
      ...e,
      ref: n,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: (r) => {
        var s, i
        ;((s = e.onCloseAutoFocus) == null || s.call(e, r),
          r.defaultPrevented ||
            (a.current || (i = t.triggerRef.current) == null || i.focus(), r.preventDefault()),
          (a.current = !1),
          (o.current = !1))
      },
      onInteractOutside: (r) => {
        var l, u
        ;((l = e.onInteractOutside) == null || l.call(e, r),
          r.defaultPrevented ||
            ((a.current = !0), r.detail.originalEvent.type === 'pointerdown' && (o.current = !0)))
        const s = r.target
        ;(((u = t.triggerRef.current) == null ? void 0 : u.contains(s)) && r.preventDefault(),
          r.detail.originalEvent.type === 'focusin' && o.current && r.preventDefault())
      },
    })
  }),
  M = p.forwardRef((e, n) => {
    const {
        __scopePopover: t,
        trapFocus: a,
        onOpenAutoFocus: o,
        onCloseAutoFocus: r,
        disableOutsidePointerEvents: s,
        onEscapeKeyDown: i,
        onPointerDownOutside: l,
        onFocusOutside: u,
        onInteractOutside: g,
        ...h
      } = e,
      f = d(v, t),
      x = m(t)
    return (
      U(),
      c.jsx(W, {
        asChild: !0,
        loop: !0,
        trapped: a,
        onMountAutoFocus: o,
        onUnmountAutoFocus: r,
        children: c.jsx(V, {
          asChild: !0,
          disableOutsidePointerEvents: s,
          onInteractOutside: g,
          onEscapeKeyDown: i,
          onPointerDownOutside: l,
          onFocusOutside: u,
          onDismiss: () => f.onOpenChange(!1),
          children: c.jsx(J, {
            'data-state': T(f.open),
            role: 'dialog',
            id: f.contentId,
            ...x,
            ...h,
            ref: n,
            style: {
              ...h.style,
              '--radix-popover-content-transform-origin': 'var(--radix-popper-transform-origin)',
              '--radix-popover-content-available-width': 'var(--radix-popper-available-width)',
              '--radix-popover-content-available-height': 'var(--radix-popper-available-height)',
              '--radix-popover-trigger-width': 'var(--radix-popper-anchor-width)',
              '--radix-popover-trigger-height': 'var(--radix-popper-anchor-height)',
            },
          }),
        }),
      })
    )
  }),
  I = 'PopoverClose',
  se = p.forwardRef((e, n) => {
    const { __scopePopover: t, ...a } = e,
      o = d(I, t)
    return c.jsx(A.button, {
      type: 'button',
      ...a,
      ref: n,
      onClick: P(e.onClick, () => o.onOpenChange(!1)),
    })
  })
se.displayName = I
var ce = 'PopoverArrow',
  ie = p.forwardRef((e, n) => {
    const { __scopePopover: t, ...a } = e,
      o = m(t)
    return c.jsx(Q, { ...o, ...a, ref: n })
  })
ie.displayName = ce
function T(e) {
  return e ? 'open' : 'closed'
}
var pe = j,
  le = y,
  ue = S,
  k = D
const Ae = pe,
  Oe = le,
  $ = p.forwardRef(({ align: e = 'center', className: n, sideOffset: t = 8, ...a }, o) =>
    c.jsx(ue, {
      children: c.jsx(k, {
        align: e,
        className: X(
          'z-50 w-72 rounded-[var(--control-radius-default)] border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
          n,
        ),
        ref: o,
        sideOffset: t,
        ...a,
      }),
    }),
  )
$.displayName = k.displayName
$.__docgenInfo = {
  description: '',
  methods: [],
  props: {
    align: { defaultValue: { value: "'center'", computed: !1 }, required: !1 },
    sideOffset: { defaultValue: { value: '8', computed: !1 }, required: !1 },
  },
}
export { $ as P, Ae as a, Oe as b }

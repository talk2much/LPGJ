import './_commonjsHelpers-Cpj98o6Y.js'
import './index-Bvak3XBe.js'
import { u as Fe, a as ye } from './index-BzdF6lRV.js'
import './index-CPyqUwFc.js'
import { P as E, c as I, a as M, u as W } from './index-CaLkuQvn.js'
import { P as Ce } from './index-DK9epJZT.js'
import { u as Ee } from './index-DVpKUQ5E.js'
import { u as Ne } from './index-WyfESzTi.js'
import { u as X, c as we } from './index-pHm51iLF.js'
import { r as s } from './index-pP6CS22B.js'
import { u as P } from './index-x8NkB57A.js'
import { j as o } from './jsx-runtime-Z5uAzocK.js'
import { L as N } from './label-gvhnoopI.js'
import { c as J } from './utils-DCADjnpI.js'

var D = 'rovingFocusGroup.onEntryFocus',
  _e = { bubbles: !1, cancelable: !0 },
  C = 'RovingFocusGroup',
  [O, Q, Se] = we(C),
  [Ge, Z] = M(C, [Se]),
  [Pe, Ae] = Ge(C),
  ee = s.forwardRef((e, t) =>
    o.jsx(O.Provider, {
      scope: e.__scopeRovingFocusGroup,
      children: o.jsx(O.Slot, {
        scope: e.__scopeRovingFocusGroup,
        children: o.jsx(Te, { ...e, ref: t }),
      }),
    }),
  )
ee.displayName = C
var Te = s.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: r,
        orientation: a,
        loop: n = !1,
        dir: u,
        currentTabStopId: l,
        defaultCurrentTabStopId: b,
        onCurrentTabStopIdChange: m,
        onEntryFocus: p,
        preventScrollOnEntryFocus: c = !1,
        ...v
      } = e,
      R = s.useRef(null),
      d = P(t, R),
      f = X(u),
      [x, i] = W({ prop: l, defaultProp: b ?? null, onChange: m, caller: C }),
      [j, T] = s.useState(!1),
      h = ye(p),
      w = Q(r),
      k = s.useRef(!1),
      [ge, U] = s.useState(0)
    return (
      s.useEffect(() => {
        const g = R.current
        if (g) return (g.addEventListener(D, h), () => g.removeEventListener(D, h))
      }, [h]),
      o.jsx(Pe, {
        scope: r,
        orientation: a,
        dir: f,
        loop: n,
        currentTabStopId: x,
        onItemFocus: s.useCallback((g) => i(g), [i]),
        onItemShiftTab: s.useCallback(() => T(!0), []),
        onFocusableItemAdd: s.useCallback(() => U((g) => g + 1), []),
        onFocusableItemRemove: s.useCallback(() => U((g) => g - 1), []),
        children: o.jsx(E.div, {
          tabIndex: j || ge === 0 ? -1 : 0,
          'data-orientation': a,
          ...v,
          ref: d,
          style: { outline: 'none', ...e.style },
          onMouseDown: I(e.onMouseDown, () => {
            k.current = !0
          }),
          onFocus: I(e.onFocus, (g) => {
            const xe = !k.current
            if (g.target === g.currentTarget && xe && !j) {
              const B = new CustomEvent(D, _e)
              if ((g.currentTarget.dispatchEvent(B), !B.defaultPrevented)) {
                const L = w().filter((F) => F.focusable),
                  he = L.find((F) => F.active),
                  Ie = L.find((F) => F.id === x),
                  je = [he, Ie, ...L].filter(Boolean).map((F) => F.ref.current)
                te(je, c)
              }
            }
            k.current = !1
          }),
          onBlur: I(e.onBlur, () => T(!1)),
        }),
      })
    )
  }),
  oe = 'RovingFocusGroupItem',
  re = s.forwardRef((e, t) => {
    const {
        __scopeRovingFocusGroup: r,
        focusable: a = !0,
        active: n = !1,
        tabStopId: u,
        children: l,
        ...b
      } = e,
      m = Fe(),
      p = u || m,
      c = Ae(oe, r),
      v = c.currentTabStopId === p,
      R = Q(r),
      { onFocusableItemAdd: d, onFocusableItemRemove: f, currentTabStopId: x } = c
    return (
      s.useEffect(() => {
        if (a) return (d(), () => f())
      }, [a, d, f]),
      o.jsx(O.ItemSlot, {
        scope: r,
        id: p,
        focusable: a,
        active: n,
        children: o.jsx(E.span, {
          tabIndex: v ? 0 : -1,
          'data-orientation': c.orientation,
          ...b,
          ref: t,
          onMouseDown: I(e.onMouseDown, (i) => {
            a ? c.onItemFocus(p) : i.preventDefault()
          }),
          onFocus: I(e.onFocus, () => c.onItemFocus(p)),
          onKeyDown: I(e.onKeyDown, (i) => {
            if (i.key === 'Tab' && i.shiftKey) {
              c.onItemShiftTab()
              return
            }
            if (i.target !== i.currentTarget) return
            const j = De(i, c.orientation, c.dir)
            if (j !== void 0) {
              if (i.metaKey || i.ctrlKey || i.altKey || i.shiftKey) return
              i.preventDefault()
              let h = R()
                .filter((w) => w.focusable)
                .map((w) => w.ref.current)
              if (j === 'last') h.reverse()
              else if (j === 'prev' || j === 'next') {
                j === 'prev' && h.reverse()
                const w = h.indexOf(i.currentTarget)
                h = c.loop ? Oe(h, w + 1) : h.slice(w + 1)
              }
              setTimeout(() => te(h))
            }
          }),
          children: typeof l == 'function' ? l({ isCurrentTabStop: v, hasTabStop: x != null }) : l,
        }),
      })
    )
  })
re.displayName = oe
var ke = {
  ArrowLeft: 'prev',
  ArrowUp: 'prev',
  ArrowRight: 'next',
  ArrowDown: 'next',
  PageUp: 'first',
  Home: 'first',
  PageDown: 'last',
  End: 'last',
}
function Le(e, t) {
  return t !== 'rtl' ? e : e === 'ArrowLeft' ? 'ArrowRight' : e === 'ArrowRight' ? 'ArrowLeft' : e
}
function De(e, t, r) {
  const a = Le(e.key, r)
  if (
    !(t === 'vertical' && ['ArrowLeft', 'ArrowRight'].includes(a)) &&
    !(t === 'horizontal' && ['ArrowUp', 'ArrowDown'].includes(a))
  )
    return ke[a]
}
function te(e, t = !1) {
  const r = document.activeElement
  for (const a of e)
    if (a === r || (a.focus({ preventScroll: t }), document.activeElement !== r)) return
}
function Oe(e, t) {
  return e.map((r, a) => e[(t + a) % e.length])
}
var Me = ee,
  Ke = re,
  K = 'Radio',
  [Ue, ae] = M(K),
  [Be, Ve] = Ue(K),
  se = s.forwardRef((e, t) => {
    const {
        __scopeRadio: r,
        name: a,
        checked: n = !1,
        required: u,
        disabled: l,
        value: b = 'on',
        onCheck: m,
        form: p,
        ...c
      } = e,
      [v, R] = s.useState(null),
      d = P(t, (i) => R(i)),
      f = s.useRef(!1),
      x = v ? p || !!v.closest('form') : !0
    return o.jsxs(Be, {
      scope: r,
      checked: n,
      disabled: l,
      children: [
        o.jsx(E.button, {
          type: 'button',
          role: 'radio',
          'aria-checked': n,
          'data-state': de(n),
          'data-disabled': l ? '' : void 0,
          disabled: l,
          value: b,
          ...c,
          ref: d,
          onClick: I(e.onClick, (i) => {
            ;(n || m == null || m(),
              x && ((f.current = i.isPropagationStopped()), f.current || i.stopPropagation()))
          }),
        }),
        x &&
          o.jsx(ce, {
            control: v,
            bubbles: !f.current,
            name: a,
            value: b,
            checked: n,
            required: u,
            disabled: l,
            form: p,
            style: { transform: 'translateX(-100%)' },
          }),
      ],
    })
  })
se.displayName = K
var ne = 'RadioIndicator',
  ie = s.forwardRef((e, t) => {
    const { __scopeRadio: r, forceMount: a, ...n } = e,
      u = Ve(ne, r)
    return o.jsx(Ce, {
      present: a || u.checked,
      children: o.jsx(E.span, {
        'data-state': de(u.checked),
        'data-disabled': u.disabled ? '' : void 0,
        ...n,
        ref: t,
      }),
    })
  })
ie.displayName = ne
var qe = 'RadioBubbleInput',
  ce = s.forwardRef(({ __scopeRadio: e, control: t, checked: r, bubbles: a = !0, ...n }, u) => {
    const l = s.useRef(null),
      b = P(l, u),
      m = Ne(r),
      p = Ee(t)
    return (
      s.useEffect(() => {
        const c = l.current
        if (!c) return
        const v = window.HTMLInputElement.prototype,
          d = Object.getOwnPropertyDescriptor(v, 'checked').set
        if (m !== r && d) {
          const f = new Event('click', { bubbles: a })
          ;(d.call(c, r), c.dispatchEvent(f))
        }
      }, [m, r, a]),
      o.jsx(E.input, {
        type: 'radio',
        'aria-hidden': !0,
        defaultChecked: r,
        ...n,
        tabIndex: -1,
        ref: b,
        style: {
          ...n.style,
          ...p,
          position: 'absolute',
          pointerEvents: 'none',
          opacity: 0,
          margin: 0,
        },
      })
    )
  })
ce.displayName = qe
function de(e) {
  return e ? 'checked' : 'unchecked'
}
var ze = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'],
  A = 'RadioGroup',
  [Ye] = M(A, [Z, ae]),
  ue = Z(),
  le = ae(),
  [He, $e] = Ye(A),
  pe = s.forwardRef((e, t) => {
    const {
        __scopeRadioGroup: r,
        name: a,
        defaultValue: n,
        value: u,
        required: l = !1,
        disabled: b = !1,
        orientation: m,
        dir: p,
        loop: c = !0,
        onValueChange: v,
        ...R
      } = e,
      d = ue(r),
      f = X(p),
      [x, i] = W({ prop: u, defaultProp: n ?? null, onChange: v, caller: A })
    return o.jsx(He, {
      scope: r,
      name: a,
      required: l,
      disabled: b,
      value: x,
      onValueChange: i,
      children: o.jsx(Me, {
        asChild: !0,
        ...d,
        orientation: m,
        dir: f,
        loop: c,
        children: o.jsx(E.div, {
          role: 'radiogroup',
          'aria-required': l,
          'aria-orientation': m,
          'data-disabled': b ? '' : void 0,
          dir: f,
          ...R,
          ref: t,
        }),
      }),
    })
  })
pe.displayName = A
var fe = 'RadioGroupItem',
  me = s.forwardRef((e, t) => {
    const { __scopeRadioGroup: r, disabled: a, ...n } = e,
      u = $e(fe, r),
      l = u.disabled || a,
      b = ue(r),
      m = le(r),
      p = s.useRef(null),
      c = P(t, p),
      v = u.value === n.value,
      R = s.useRef(!1)
    return (
      s.useEffect(() => {
        const d = (x) => {
            ze.includes(x.key) && (R.current = !0)
          },
          f = () => (R.current = !1)
        return (
          document.addEventListener('keydown', d),
          document.addEventListener('keyup', f),
          () => {
            ;(document.removeEventListener('keydown', d), document.removeEventListener('keyup', f))
          }
        )
      }, []),
      o.jsx(Ke, {
        asChild: !0,
        ...b,
        focusable: !l,
        active: v,
        children: o.jsx(se, {
          disabled: l,
          required: u.required,
          checked: v,
          ...m,
          ...n,
          name: u.name,
          ref: c,
          onCheck: () => u.onValueChange(n.value),
          onKeyDown: I((d) => {
            d.key === 'Enter' && d.preventDefault()
          }),
          onFocus: I(n.onFocus, () => {
            var d
            R.current && ((d = p.current) == null || d.click())
          }),
        }),
      })
    )
  })
me.displayName = fe
var We = 'RadioGroupIndicator',
  ve = s.forwardRef((e, t) => {
    const { __scopeRadioGroup: r, ...a } = e,
      n = le(r)
    return o.jsx(ie, { ...n, ...a, ref: t })
  })
ve.displayName = We
var be = pe,
  Re = me,
  Xe = ve
const _ = s.forwardRef(({ className: e, ...t }, r) =>
  o.jsx(be, { className: J('grid gap-3', e), ref: r, ...t }),
)
_.displayName = be.displayName
const y = s.forwardRef(({ className: e, ...t }, r) =>
  o.jsx(Re, {
    className: J(
      'aspect-square size-4 shrink-0 rounded-full border border-input bg-background text-primary shadow-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20',
      e,
    ),
    ref: r,
    ...t,
    children: o.jsx(Xe, {
      className: 'flex items-center justify-center',
      children: o.jsx('span', { className: 'block size-2 rounded-full bg-current' }),
    }),
  }),
)
y.displayName = Re.displayName
_.__docgenInfo = { description: '', methods: [] }
y.__docgenInfo = { description: '', methods: [] }
const fo = {
    title: 'Components/RadioGroup',
    component: _,
    parameters: {
      docs: { description: { component: '基础单选组控件，适合审批结论、售后方案和互斥决策。' } },
    },
  },
  S = {
    render: () =>
      o.jsxs(_, {
        className: 'max-w-md',
        defaultValue: 'approve',
        children: [
          o.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              o.jsx(y, { id: 'approve', value: 'approve' }),
              o.jsx(N, { htmlFor: 'approve', children: '通过申请' }),
            ],
          }),
          o.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              o.jsx(y, { id: 'revise', value: 'revise' }),
              o.jsx(N, { htmlFor: 'revise', children: '退回补充信息' }),
            ],
          }),
          o.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              o.jsx(y, { id: 'reject', value: 'reject' }),
              o.jsx(N, { htmlFor: 'reject', children: '拒绝处理' }),
            ],
          }),
        ],
      }),
  },
  G = {
    render: () =>
      o.jsxs(_, {
        className: 'max-w-md',
        defaultValue: 'approve',
        children: [
          o.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              o.jsx(y, { id: 'approve-disabled', value: 'approve' }),
              o.jsx(N, { htmlFor: 'approve-disabled', children: '通过申请' }),
            ],
          }),
          o.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              o.jsx(y, { disabled: !0, id: 'reject-disabled', value: 'reject' }),
              o.jsx(N, { htmlFor: 'reject-disabled', children: '当前不可选择' }),
            ],
          }),
        ],
      }),
  }
var V, q, z
S.parameters = {
  ...S.parameters,
  docs: {
    ...((V = S.parameters) == null ? void 0 : V.docs),
    source: {
      originalSource: `{
  render: () => <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve" value="approve" />
        <Label htmlFor="approve">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="revise" value="revise" />
        <Label htmlFor="revise">退回补充信息</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="reject" value="reject" />
        <Label htmlFor="reject">拒绝处理</Label>
      </div>
    </RadioGroup>
}`,
      ...((z = (q = S.parameters) == null ? void 0 : q.docs) == null ? void 0 : z.source),
    },
  },
}
var Y, H, $
G.parameters = {
  ...G.parameters,
  docs: {
    ...((Y = G.parameters) == null ? void 0 : Y.docs),
    source: {
      originalSource: `{
  render: () => <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve-disabled" value="approve" />
        <Label htmlFor="approve-disabled">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem disabled id="reject-disabled" value="reject" />
        <Label htmlFor="reject-disabled">当前不可选择</Label>
      </div>
    </RadioGroup>
}`,
      ...(($ = (H = G.parameters) == null ? void 0 : H.docs) == null ? void 0 : $.source),
    },
  },
}
const mo = ['Playground', 'DisabledOption']
export { G as DisabledOption, S as Playground, mo as __namedExportsOrder, fo as default }

import './_commonjsHelpers-Cpj98o6Y.js'
import { C as te } from './check-NJv94lVM.js'
import './createLucideIcon-B2YOiVMc.js'
import './index-Bvak3XBe.js'
import './index-CPyqUwFc.js'
import { P as I, u as V, a as W, c as w } from './index-CaLkuQvn.js'
import { P as ee } from './index-DK9epJZT.js'
import { u as Z } from './index-DVpKUQ5E.js'
import { u as Y } from './index-WyfESzTi.js'
import { r as i } from './index-pP6CS22B.js'
import { u as z } from './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { L as N } from './label-gvhnoopI.js'
import { c as re } from './utils-DCADjnpI.js'

var E = 'Checkbox',
  [oe] = W(E),
  [ce, L] = oe(E)
function se(t) {
  const {
      __scopeCheckbox: s,
      checked: o,
      children: u,
      defaultChecked: a,
      disabled: r,
      form: h,
      name: p,
      onCheckedChange: d,
      required: x,
      value: k = 'on',
      internal_do_not_use_render: l,
    } = t,
    [m, g] = V({ prop: o, defaultProp: a ?? !1, onChange: d, caller: E }),
    [v, C] = i.useState(null),
    [j, c] = i.useState(null),
    n = i.useRef(!1),
    P = v ? !!h || !!v.closest('form') : !0,
    R = {
      checked: m,
      disabled: r,
      setChecked: g,
      control: v,
      setControl: C,
      name: p,
      form: h,
      value: k,
      hasConsumerStoppedPropagationRef: n,
      required: x,
      defaultChecked: f(a) ? !1 : a,
      isFormControl: P,
      bubbleInput: j,
      setBubbleInput: c,
    }
  return e.jsx(ce, { scope: s, ...R, children: ae(l) ? l(R) : u })
}
var D = 'CheckboxTrigger',
  H = i.forwardRef(({ __scopeCheckbox: t, onKeyDown: s, onClick: o, ...u }, a) => {
    const {
        control: r,
        value: h,
        disabled: p,
        checked: d,
        required: x,
        setControl: k,
        setChecked: l,
        hasConsumerStoppedPropagationRef: m,
        isFormControl: g,
        bubbleInput: v,
      } = L(D, t),
      C = z(a, k),
      j = i.useRef(d)
    return (
      i.useEffect(() => {
        const c = r == null ? void 0 : r.form
        if (c) {
          const n = () => l(j.current)
          return (c.addEventListener('reset', n), () => c.removeEventListener('reset', n))
        }
      }, [r, l]),
      e.jsx(I.button, {
        type: 'button',
        role: 'checkbox',
        'aria-checked': f(d) ? 'mixed' : d,
        'aria-required': x,
        'data-state': $(d),
        'data-disabled': p ? '' : void 0,
        disabled: p,
        value: h,
        ...u,
        ref: C,
        onKeyDown: w(s, (c) => {
          c.key === 'Enter' && c.preventDefault()
        }),
        onClick: w(o, (c) => {
          ;(l((n) => (f(n) ? !0 : !n)),
            v && g && ((m.current = c.isPropagationStopped()), m.current || c.stopPropagation()))
        }),
      })
    )
  })
H.displayName = D
var S = i.forwardRef((t, s) => {
  const {
    __scopeCheckbox: o,
    name: u,
    checked: a,
    defaultChecked: r,
    required: h,
    disabled: p,
    value: d,
    onCheckedChange: x,
    form: k,
    ...l
  } = t
  return e.jsx(se, {
    __scopeCheckbox: o,
    checked: a,
    defaultChecked: r,
    disabled: p,
    required: h,
    onCheckedChange: x,
    name: u,
    form: k,
    value: d,
    internal_do_not_use_render: ({ isFormControl: m }) =>
      e.jsxs(e.Fragment, {
        children: [
          e.jsx(H, { ...l, ref: s, __scopeCheckbox: o }),
          m && e.jsx(X, { __scopeCheckbox: o }),
        ],
      }),
  })
})
S.displayName = E
var G = 'CheckboxIndicator',
  K = i.forwardRef((t, s) => {
    const { __scopeCheckbox: o, forceMount: u, ...a } = t,
      r = L(G, o)
    return e.jsx(ee, {
      present: u || f(r.checked) || r.checked === !0,
      children: e.jsx(I.span, {
        'data-state': $(r.checked),
        'data-disabled': r.disabled ? '' : void 0,
        ...a,
        ref: s,
        style: { pointerEvents: 'none', ...t.style },
      }),
    })
  })
K.displayName = G
var U = 'CheckboxBubbleInput',
  X = i.forwardRef(({ __scopeCheckbox: t, ...s }, o) => {
    const {
        control: u,
        hasConsumerStoppedPropagationRef: a,
        checked: r,
        defaultChecked: h,
        required: p,
        disabled: d,
        name: x,
        value: k,
        form: l,
        bubbleInput: m,
        setBubbleInput: g,
      } = L(U, t),
      v = z(o, g),
      C = Y(r),
      j = Z(u)
    i.useEffect(() => {
      const n = m
      if (!n) return
      const P = window.HTMLInputElement.prototype,
        F = Object.getOwnPropertyDescriptor(P, 'checked').set,
        J = !a.current
      if (C !== r && F) {
        const Q = new Event('click', { bubbles: J })
        ;((n.indeterminate = f(r)), F.call(n, f(r) ? !1 : r), n.dispatchEvent(Q))
      }
    }, [m, C, r, a])
    const c = i.useRef(f(r) ? !1 : r)
    return e.jsx(I.input, {
      type: 'checkbox',
      'aria-hidden': !0,
      defaultChecked: h ?? c.current,
      required: p,
      disabled: d,
      name: x,
      value: k,
      form: l,
      ...s,
      tabIndex: -1,
      ref: v,
      style: {
        ...s.style,
        ...j,
        position: 'absolute',
        pointerEvents: 'none',
        opacity: 0,
        margin: 0,
        transform: 'translateX(-100%)',
      },
    })
  })
X.displayName = U
function ae(t) {
  return typeof t == 'function'
}
function f(t) {
  return t === 'indeterminate'
}
function $(t) {
  return f(t) ? 'indeterminate' : t ? 'checked' : 'unchecked'
}
const b = i.forwardRef(({ className: t, ...s }, o) =>
  e.jsx(S, {
    className: re(
      'peer size-4 shrink-0 rounded-[calc(var(--control-radius-sm)-2px)] border border-input bg-background text-primary shadow-none transition-[background-color,border-color,color,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground aria-invalid:border-destructive aria-invalid:ring-destructive/20',
      t,
    ),
    ref: o,
    ...s,
    children: e.jsx(K, {
      className: 'flex items-center justify-center text-current',
      children: e.jsx(te, { className: 'size-3.5' }),
    }),
  }),
)
b.displayName = S.displayName
b.__docgenInfo = { description: '', methods: [] }
const ge = {
    title: 'Components/Checkbox',
    component: b,
    parameters: {
      docs: {
        description: { component: '基础多选勾选控件，适合附加服务、协议确认和可叠加选项。' },
      },
    },
  },
  y = {
    render: () =>
      e.jsxs('div', {
        className: 'flex items-center gap-3',
        children: [
          e.jsx(b, { id: 'master-retouch' }),
          e.jsx(N, { htmlFor: 'master-retouch', children: '需要大师精修' }),
        ],
      }),
  },
  _ = {
    render: () =>
      e.jsxs('div', {
        className: 'flex flex-col gap-4',
        children: [
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(b, { id: 'checkbox-default' }),
              e.jsx(N, { htmlFor: 'checkbox-default', children: '默认状态' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(b, { checked: !0, id: 'checkbox-checked' }),
              e.jsx(N, { htmlFor: 'checkbox-checked', children: '已勾选' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(b, { 'aria-invalid': !0, checked: !0, id: 'checkbox-error' }),
              e.jsx(N, { htmlFor: 'checkbox-error', children: '错误态' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(b, { disabled: !0, id: 'checkbox-disabled' }),
              e.jsx(N, { htmlFor: 'checkbox-disabled', children: '不可操作' }),
            ],
          }),
        ],
      }),
  }
var B, M, T
y.parameters = {
  ...y.parameters,
  docs: {
    ...((B = y.parameters) == null ? void 0 : B.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex items-center gap-3">
      <Checkbox id="master-retouch" />
      <Label htmlFor="master-retouch">需要大师精修</Label>
    </div>
}`,
      ...((T = (M = y.parameters) == null ? void 0 : M.docs) == null ? void 0 : T.source),
    },
  },
}
var q, A, O
_.parameters = {
  ..._.parameters,
  docs: {
    ...((q = _.parameters) == null ? void 0 : q.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-default" />
        <Label htmlFor="checkbox-default">默认状态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox checked id="checkbox-checked" />
        <Label htmlFor="checkbox-checked">已勾选</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox aria-invalid checked id="checkbox-error" />
        <Label htmlFor="checkbox-error">错误态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox disabled id="checkbox-disabled" />
        <Label htmlFor="checkbox-disabled">不可操作</Label>
      </div>
    </div>
}`,
      ...((O = (A = _.parameters) == null ? void 0 : A.docs) == null ? void 0 : O.source),
    },
  },
}
const je = ['Playground', 'States']
export { y as Playground, _ as States, je as __namedExportsOrder, ge as default }

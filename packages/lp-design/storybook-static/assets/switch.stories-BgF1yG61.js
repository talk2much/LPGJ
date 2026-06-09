import './_commonjsHelpers-Cpj98o6Y.js'
import './index-Bvak3XBe.js'
import './index-CPyqUwFc.js'
import { c as D, P as F, a as W, u as q } from './index-CaLkuQvn.js'
import { u as $ } from './index-DVpKUQ5E.js'
import { u as X } from './index-WyfESzTi.js'
import { r } from './index-pP6CS22B.js'
import { u as B } from './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { L as w } from './label-gvhnoopI.js'
import { c as G } from './utils-DCADjnpI.js'

var v = 'Switch',
  [J] = W(v),
  [K, Q] = J(v),
  I = r.forwardRef((s, o) => {
    const {
        __scopeSwitch: t,
        name: c,
        checked: a,
        defaultChecked: g,
        required: l,
        disabled: i,
        value: m = 'on',
        onCheckedChange: S,
        form: d,
        ...k
      } = s,
      [p, u] = r.useState(null),
      j = B(o, (f) => u(f)),
      N = r.useRef(!1),
      C = p ? d || !!p.closest('form') : !0,
      [h, O] = q({ prop: a, defaultProp: g ?? !1, onChange: S, caller: v })
    return e.jsxs(K, {
      scope: t,
      checked: h,
      disabled: i,
      children: [
        e.jsx(F.button, {
          type: 'button',
          role: 'switch',
          'aria-checked': h,
          'aria-required': l,
          'data-state': z(h),
          'data-disabled': i ? '' : void 0,
          disabled: i,
          value: m,
          ...k,
          ref: j,
          onClick: D(s.onClick, (f) => {
            ;(O((U) => !U),
              C && ((N.current = f.isPropagationStopped()), N.current || f.stopPropagation()))
          }),
        }),
        C &&
          e.jsx(H, {
            control: p,
            bubbles: !N.current,
            name: c,
            value: m,
            checked: h,
            required: l,
            disabled: i,
            form: d,
            style: { transform: 'translateX(-100%)' },
          }),
      ],
    })
  })
I.displayName = v
var T = 'SwitchThumb',
  M = r.forwardRef((s, o) => {
    const { __scopeSwitch: t, ...c } = s,
      a = Q(T, t)
    return e.jsx(F.span, {
      'data-state': z(a.checked),
      'data-disabled': a.disabled ? '' : void 0,
      ...c,
      ref: o,
    })
  })
M.displayName = T
var V = 'SwitchBubbleInput',
  H = r.forwardRef(({ __scopeSwitch: s, control: o, checked: t, bubbles: c = !0, ...a }, g) => {
    const l = r.useRef(null),
      i = B(l, g),
      m = X(t),
      S = $(o)
    return (
      r.useEffect(() => {
        const d = l.current
        if (!d) return
        const k = window.HTMLInputElement.prototype,
          u = Object.getOwnPropertyDescriptor(k, 'checked').set
        if (m !== t && u) {
          const j = new Event('click', { bubbles: c })
          ;(u.call(d, t), d.dispatchEvent(j))
        }
      }, [m, t, c]),
      e.jsx('input', {
        type: 'checkbox',
        'aria-hidden': !0,
        defaultChecked: t,
        ...a,
        tabIndex: -1,
        ref: i,
        style: {
          ...a.style,
          ...S,
          position: 'absolute',
          pointerEvents: 'none',
          opacity: 0,
          margin: 0,
        },
      })
    )
  })
H.displayName = V
function z(s) {
  return s ? 'checked' : 'unchecked'
}
var A = I,
  Y = M
const n = r.forwardRef(({ className: s, ...o }, t) =>
  e.jsx(A, {
    className: G(
      'peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent bg-input shadow-none transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-muted',
      s,
    ),
    ref: t,
    ...o,
    children: e.jsx(Y, {
      className:
        'pointer-events-none block size-4 rounded-full bg-background shadow-sm ring-0 transition-transform duration-150 ease-out data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5',
    }),
  }),
)
n.displayName = A.displayName
n.__docgenInfo = { description: '', methods: [] }
const le = {
    title: 'Components/Switch',
    component: n,
    parameters: {
      docs: { description: { component: '基础开关控件，适合即时生效的布尔状态切换。' } },
    },
  },
  b = {
    render: () =>
      e.jsxs('div', {
        className: 'flex items-center gap-3',
        children: [
          e.jsx(n, { id: 'compare-mode' }),
          e.jsx(w, { htmlFor: 'compare-mode', children: '显示原片对比' }),
        ],
      }),
  },
  x = {
    render: () =>
      e.jsxs('div', {
        className: 'flex flex-col gap-4',
        children: [
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(n, { id: 'switch-off' }),
              e.jsx(w, { htmlFor: 'switch-off', children: '关闭' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(n, { checked: !0, id: 'switch-on' }),
              e.jsx(w, { htmlFor: 'switch-on', children: '开启' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex items-center gap-3',
            children: [
              e.jsx(n, { disabled: !0, id: 'switch-disabled' }),
              e.jsx(w, { htmlFor: 'switch-disabled', children: '禁用' }),
            ],
          }),
        ],
      }),
  }
var y, P, _
b.parameters = {
  ...b.parameters,
  docs: {
    ...((y = b.parameters) == null ? void 0 : y.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex items-center gap-3">
      <Switch id="compare-mode" />
      <Label htmlFor="compare-mode">显示原片对比</Label>
    </div>
}`,
      ...((_ = (P = b.parameters) == null ? void 0 : P.docs) == null ? void 0 : _.source),
    },
  },
}
var E, L, R
x.parameters = {
  ...x.parameters,
  docs: {
    ...((E = x.parameters) == null ? void 0 : E.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch id="switch-off" />
        <Label htmlFor="switch-off">关闭</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch checked id="switch-on" />
        <Label htmlFor="switch-on">开启</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch disabled id="switch-disabled" />
        <Label htmlFor="switch-disabled">禁用</Label>
      </div>
    </div>
}`,
      ...((R = (L = x.parameters) == null ? void 0 : L.docs) == null ? void 0 : R.source),
    },
  },
}
const me = ['Playground', 'States']
export { b as Playground, x as States, me as __namedExportsOrder, le as default }

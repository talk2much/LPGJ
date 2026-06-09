import './index-Bvak3XBe.js'
import { c as b, a as p } from './index-CPyqUwFc.js'
import { r as s } from './index-pP6CS22B.js'
import { j as i } from './jsx-runtime-Z5uAzocK.js'
import { c as v } from './utils-DCADjnpI.js'

var w = [
    'a',
    'button',
    'div',
    'form',
    'h2',
    'h3',
    'img',
    'input',
    'label',
    'li',
    'nav',
    'ol',
    'p',
    'select',
    'span',
    'svg',
    'ul',
  ],
  x = w.reduce((t, a) => {
    const e = p(`Primitive.${a}`),
      o = s.forwardRef((r, d) => {
        const { asChild: f, ...c } = r,
          u = f ? e : a
        return (
          typeof window < 'u' && (window[Symbol.for('radix-ui')] = !0),
          i.jsx(u, { ...c, ref: d })
        )
      })
    return ((o.displayName = `Primitive.${a}`), { ...t, [a]: o })
  }, {}),
  N = 'Label',
  l = s.forwardRef((t, a) =>
    i.jsx(x.label, {
      ...t,
      ref: a,
      onMouseDown: (e) => {
        var r
        e.target.closest('button, input, select, textarea') ||
          ((r = t.onMouseDown) == null || r.call(t, e),
          !e.defaultPrevented && e.detail > 1 && e.preventDefault())
      },
    }),
  )
l.displayName = N
var n = l
const g = b(
    'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
  ),
  m = s.forwardRef(({ className: t, ...a }, e) => i.jsx(n, { className: v(g(), t), ref: e, ...a }))
m.displayName = n.displayName
m.__docgenInfo = { description: '', methods: [] }
export { m as L }

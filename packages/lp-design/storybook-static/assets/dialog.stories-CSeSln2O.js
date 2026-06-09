import './Combination-ClsRP5_w.js'
import './_commonjsHelpers-Cpj98o6Y.js'
import { B as i } from './button-BmWBzknI.js'
import './createLucideIcon-B2YOiVMc.js'
import { P as F, a as H, b as N, O as T, R as b, D as v, T as w, C as y } from './index-BpQmksMU.js'
import './index-Bvak3XBe.js'
import './index-BzdF6lRV.js'
import './index-CPyqUwFc.js'
import './index-CaLkuQvn.js'
import './index-D7IwHnCp.js'
import './index-DK9epJZT.js'
import { r as d } from './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { c as n } from './utils-DCADjnpI.js'
import { X as R } from './x-CGqRDkaV.js'

const B = b,
  z = w,
  E = F,
  _ = d.forwardRef(({ className: o, ...a }, t) =>
    e.jsx(T, {
      className: n(
        'fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        o,
      ),
      ref: t,
      ...a,
    }),
  )
_.displayName = T.displayName
const s = d.forwardRef(({ className: o, children: a, ...t }, C) =>
  e.jsxs(E, {
    children: [
      e.jsx(_, {}),
      e.jsxs(y, {
        className: n(
          'fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-background p-5 shadow-lg duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          o,
        ),
        ref: C,
        ...t,
        children: [
          a,
          e.jsxs(H, {
            className:
              'absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring disabled:pointer-events-none',
            children: [
              e.jsx(R, { className: 'size-4' }),
              e.jsx('span', { className: 'sr-only', children: '关闭' }),
            ],
          }),
        ],
      }),
    ],
  }),
)
s.displayName = y.displayName
function c({ className: o, ...a }) {
  return e.jsx('div', { className: n('flex flex-col space-y-1.5 text-left', o), ...a })
}
c.displayName = 'DialogHeader'
function m({ className: o, ...a }) {
  return e.jsx('div', {
    className: n('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', o),
    ...a,
  })
}
m.displayName = 'DialogFooter'
const g = d.forwardRef(({ className: o, ...a }, t) =>
  e.jsx(N, { className: n('text-base font-semibold leading-none', o), ref: t, ...a }),
)
g.displayName = N.displayName
const p = d.forwardRef(({ className: o, ...a }, t) =>
  e.jsx(v, { className: n('text-sm text-muted-foreground', o), ref: t, ...a }),
)
p.displayName = v.displayName
s.__docgenInfo = { description: '', methods: [] }
p.__docgenInfo = { description: '', methods: [] }
m.__docgenInfo = { description: '', methods: [], displayName: 'DialogFooter' }
c.__docgenInfo = { description: '', methods: [], displayName: 'DialogHeader' }
g.__docgenInfo = { description: '', methods: [] }
const W = {
    title: 'Components/Dialog',
    component: s,
    parameters: {
      docs: {
        description: { component: '基础模态弹窗，适合确认、审批说明和需要打断当前流程的交互。' },
      },
    },
  },
  r = {
    render: () =>
      e.jsx(B, {
        open: !0,
        children: e.jsxs(s, {
          children: [
            e.jsxs(c, {
              children: [
                e.jsx(g, { children: '确认提交审核？' }),
                e.jsx(p, { children: '提交后订单将进入平台复核队列，当前销售不可继续编辑。' }),
              ],
            }),
            e.jsxs(m, {
              children: [
                e.jsx(i, { variant: 'outline', children: '取消' }),
                e.jsx(i, { children: '确认提交' }),
              ],
            }),
          ],
        }),
      }),
  },
  l = {
    render: () =>
      e.jsxs(B, {
        children: [
          e.jsx(z, {
            asChild: !0,
            children: e.jsx(i, { variant: 'outline', children: '打开审核弹窗' }),
          }),
          e.jsxs(s, {
            children: [
              e.jsxs(c, {
                children: [
                  e.jsx(g, { children: '更新订单标签' }),
                  e.jsx(p, { children: '标签会同步影响工作台筛选与预警分组。' }),
                ],
              }),
              e.jsxs(m, {
                children: [
                  e.jsx(i, { variant: 'outline', children: '稍后处理' }),
                  e.jsx(i, { children: '立即更新' }),
                ],
              }),
            ],
          }),
        ],
      }),
  }
var u, x, D
r.parameters = {
  ...r.parameters,
  docs: {
    ...((u = r.parameters) == null ? void 0 : u.docs),
    source: {
      originalSource: `{
  render: () => <Dialog open>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>确认提交审核？</DialogTitle>
          <DialogDescription>提交后订单将进入平台复核队列，当前销售不可继续编辑。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">取消</Button>
          <Button>确认提交</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,
      ...((D = (x = r.parameters) == null ? void 0 : x.docs) == null ? void 0 : D.source),
    },
  },
}
var f, h, j
l.parameters = {
  ...l.parameters,
  docs: {
    ...((f = l.parameters) == null ? void 0 : f.docs),
    source: {
      originalSource: `{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">打开审核弹窗</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>更新订单标签</DialogTitle>
          <DialogDescription>标签会同步影响工作台筛选与预警分组。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">稍后处理</Button>
          <Button>立即更新</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,
      ...((j = (h = l.parameters) == null ? void 0 : h.docs) == null ? void 0 : j.source),
    },
  },
}
const Y = ['Playground', 'TriggerExample']
export { r as Playground, l as TriggerExample, Y as __namedExportsOrder, W as default }

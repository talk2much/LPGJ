import './Combination-ClsRP5_w.js'
import './_commonjsHelpers-Cpj98o6Y.js'
import { B as u } from './button-BmWBzknI.js'
import './createLucideIcon-B2YOiVMc.js'
import { O as B, b as C, R as F, T as I, a as O, P, C as T, D as _ } from './index-BpQmksMU.js'
import './index-Bvak3XBe.js'
import './index-BzdF6lRV.js'
import { c as V } from './index-CPyqUwFc.js'
import './index-CaLkuQvn.js'
import './index-D7IwHnCp.js'
import './index-DK9epJZT.js'
import { r as p } from './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { c as s } from './utils-DCADjnpI.js'
import { X as z } from './x-CGqRDkaV.js'

const x = F,
  k = I,
  q = P,
  H = p.forwardRef(({ className: r, ...a }, t) =>
    e.jsx(B, {
      className: s(
        'fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
        r,
      ),
      ref: t,
      ...a,
    }),
  )
H.displayName = B.displayName
const L = V(
    'fixed z-50 flex flex-col gap-4 border bg-background p-5 shadow-lg outline-none duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in',
    {
      variants: {
        side: {
          top: 'inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
          bottom:
            'inset-x-0 bottom-0 rounded-t-lg border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
          left: 'inset-y-0 left-0 h-full w-[min(100%,24rem)] border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left',
          right:
            'inset-y-0 right-0 h-full w-[min(100%,24rem)] border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right',
        },
      },
      defaultVariants: { side: 'right' },
    },
  ),
  o = p.forwardRef(({ children: r, className: a, side: t = 'right', showClose: R = !0, ...S }, E) =>
    e.jsxs(q, {
      children: [
        e.jsx(H, {}),
        e.jsxs(T, {
          className: s(L({ side: t }), a),
          ref: E,
          ...S,
          children: [
            r,
            R
              ? e.jsxs(O, {
                  className:
                    'absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring disabled:pointer-events-none',
                  children: [
                    e.jsx(z, { className: 'size-4' }),
                    e.jsx('span', { className: 'sr-only', children: '关闭' }),
                  ],
                })
              : null,
          ],
        }),
      ],
    }),
  )
o.displayName = T.displayName
function n({ className: r, ...a }) {
  return e.jsx('div', { className: s('flex flex-col gap-1.5 text-left', r), ...a })
}
n.displayName = 'DrawerHeader'
function h({ className: r, ...a }) {
  return e.jsx('div', {
    className: s('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', r),
    ...a,
  })
}
h.displayName = 'DrawerFooter'
const i = p.forwardRef(({ className: r, ...a }, t) =>
  e.jsx(C, { className: s('text-base font-semibold leading-none', r), ref: t, ...a }),
)
i.displayName = C.displayName
const d = p.forwardRef(({ className: r, ...a }, t) =>
  e.jsx(_, { className: s('text-sm text-muted-foreground', r), ref: t, ...a }),
)
d.displayName = _.displayName
o.__docgenInfo = {
  description: '',
  methods: [],
  props: {
    showClose: {
      required: !1,
      tsType: { name: 'boolean' },
      description: '',
      defaultValue: { value: 'true', computed: !1 },
    },
    side: { defaultValue: { value: "'right'", computed: !1 }, required: !1 },
  },
}
d.__docgenInfo = { description: '', methods: [] }
h.__docgenInfo = { description: '', methods: [], displayName: 'DrawerFooter' }
n.__docgenInfo = { description: '', methods: [], displayName: 'DrawerHeader' }
i.__docgenInfo = { description: '', methods: [] }
const se = {
    title: 'Components/Drawer',
    component: o,
    parameters: {
      docs: {
        description: {
          component: '基础侧边抽屉，适合详情预览、历史记录和不希望打断上下文的辅助流程。',
        },
      },
    },
  },
  l = {
    render: () =>
      e.jsx(x, {
        open: !0,
        children: e.jsxs(o, {
          side: 'right',
          children: [
            e.jsxs(n, {
              children: [
                e.jsx(i, { children: '订单详情' }),
                e.jsx(d, { children: '适合在列表上下文中查看客户信息、交付节点和生产历史。' }),
              ],
            }),
            e.jsxs('div', {
              className: 'space-y-3 text-sm',
              children: [
                e.jsx('div', { children: '订单号：LP20260602001' }),
                e.jsx('div', { children: '客户：林女士' }),
                e.jsx('div', { children: '拍摄日期：2026/06/08' }),
                e.jsx('div', { children: '当前状态：待精修' }),
              ],
            }),
            e.jsxs(h, {
              children: [
                e.jsx(u, { variant: 'outline', children: '关闭' }),
                e.jsx(u, { children: '进入完整详情' }),
              ],
            }),
          ],
        }),
      }),
  },
  c = {
    render: () =>
      e.jsx(x, {
        open: !0,
        children: e.jsxs(o, {
          side: 'bottom',
          className: 'max-h-[75vh]',
          children: [
            e.jsxs(n, {
              children: [
                e.jsx(i, { children: '筛选订单' }),
                e.jsx(d, { children: '移动端或窄屏场景优先使用底部弹出面板承载筛选条件。' }),
              ],
            }),
            e.jsxs('div', {
              className: 'grid gap-3 text-sm',
              children: [
                e.jsx('div', { className: 'rounded-md border p-3', children: '订单状态' }),
                e.jsx('div', { className: 'rounded-md border p-3', children: '拍摄日期' }),
                e.jsx('div', { className: 'rounded-md border p-3', children: '销售负责人' }),
              ],
            }),
          ],
        }),
      }),
  },
  m = {
    render: () =>
      e.jsxs(x, {
        children: [
          e.jsx(k, {
            asChild: !0,
            children: e.jsx(u, { variant: 'outline', children: '打开抽屉' }),
          }),
          e.jsx(o, {
            children: e.jsxs(n, {
              children: [
                e.jsx(i, { children: '生产历史' }),
                e.jsx(d, { children: '适合承载时间线、日志和上下文说明。' }),
              ],
            }),
          }),
        ],
      }),
  }
var D, f, w
l.parameters = {
  ...l.parameters,
  docs: {
    ...((D = l.parameters) == null ? void 0 : D.docs),
    source: {
      originalSource: `{
  render: () => <Drawer open>
      <DrawerContent side="right">
        <DrawerHeader>
          <DrawerTitle>订单详情</DrawerTitle>
          <DrawerDescription>适合在列表上下文中查看客户信息、交付节点和生产历史。</DrawerDescription>
        </DrawerHeader>
        <div className="space-y-3 text-sm">
          <div>订单号：LP20260602001</div>
          <div>客户：林女士</div>
          <div>拍摄日期：2026/06/08</div>
          <div>当前状态：待精修</div>
        </div>
        <DrawerFooter>
          <Button variant="outline">关闭</Button>
          <Button>进入完整详情</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
}`,
      ...((w = (f = l.parameters) == null ? void 0 : f.docs) == null ? void 0 : w.source),
    },
  },
}
var g, v, j
c.parameters = {
  ...c.parameters,
  docs: {
    ...((g = c.parameters) == null ? void 0 : g.docs),
    source: {
      originalSource: `{
  render: () => <Drawer open>
      <DrawerContent side="bottom" className="max-h-[75vh]">
        <DrawerHeader>
          <DrawerTitle>筛选订单</DrawerTitle>
          <DrawerDescription>移动端或窄屏场景优先使用底部弹出面板承载筛选条件。</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-3 text-sm">
          <div className="rounded-md border p-3">订单状态</div>
          <div className="rounded-md border p-3">拍摄日期</div>
          <div className="rounded-md border p-3">销售负责人</div>
        </div>
      </DrawerContent>
    </Drawer>
}`,
      ...((j = (v = c.parameters) == null ? void 0 : v.docs) == null ? void 0 : j.source),
    },
  },
}
var N, b, y
m.parameters = {
  ...m.parameters,
  docs: {
    ...((N = m.parameters) == null ? void 0 : N.docs),
    source: {
      originalSource: `{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开抽屉</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>生产历史</DrawerTitle>
          <DrawerDescription>适合承载时间线、日志和上下文说明。</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
}`,
      ...((y = (b = m.parameters) == null ? void 0 : b.docs) == null ? void 0 : y.source),
    },
  },
}
const oe = ['RightSideDetail', 'BottomSheet', 'TriggerExample']
export {
  c as BottomSheet,
  l as RightSideDetail,
  m as TriggerExample,
  oe as __namedExportsOrder,
  se as default,
}

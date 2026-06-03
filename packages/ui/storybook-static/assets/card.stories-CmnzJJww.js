import './_commonjsHelpers-Cpj98o6Y.js'
import { B as h } from './button-BmWBzknI.js'
import './createLucideIcon-B2YOiVMc.js'
import './index-CPyqUwFc.js'
import { r as d } from './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { c as t } from './utils-DCADjnpI.js'

const o = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('div', {
    className: t('rounded-lg border bg-card text-card-foreground shadow-sm', r),
    ref: s,
    ...a,
  }),
)
o.displayName = 'Card'
const c = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('div', { className: t('flex flex-col space-y-1.5 p-5', r), ref: s, ...a }),
)
c.displayName = 'CardHeader'
const m = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('h3', {
    className: t('text-base font-semibold leading-none tracking-normal', r),
    ref: s,
    ...a,
  }),
)
m.displayName = 'CardTitle'
const l = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('p', { className: t('text-sm text-muted-foreground', r), ref: s, ...a }),
)
l.displayName = 'CardDescription'
const p = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('div', { className: t('p-5 pt-0', r), ref: s, ...a }),
)
p.displayName = 'CardContent'
const C = d.forwardRef(({ className: r, ...a }, s) =>
  e.jsx('div', { className: t('flex items-center p-5 pt-0', r), ref: s, ...a }),
)
C.displayName = 'CardFooter'
o.__docgenInfo = { description: '', methods: [], displayName: 'Card' }
p.__docgenInfo = { description: '', methods: [], displayName: 'CardContent' }
l.__docgenInfo = { description: '', methods: [], displayName: 'CardDescription' }
C.__docgenInfo = { description: '', methods: [], displayName: 'CardFooter' }
c.__docgenInfo = { description: '', methods: [], displayName: 'CardHeader' }
m.__docgenInfo = { description: '', methods: [], displayName: 'CardTitle' }
const T = {
    title: 'Components/Card',
    component: o,
    parameters: {
      docs: { description: { component: '基础信息容器，适合承载指标块、订单摘要和配置分组。' } },
    },
  },
  n = {
    render: () =>
      e.jsxs(o, {
        className: 'max-w-sm',
        children: [
          e.jsxs(c, {
            children: [
              e.jsx(m, { children: '今日新增订单' }),
              e.jsx(l, { children: '截止 18:00，含待确认与待排期订单' }),
            ],
          }),
          e.jsx(p, {
            children: e.jsx('div', { className: 'text-3xl font-semibold', children: '128' }),
          }),
          e.jsxs(C, {
            className: 'justify-between text-sm text-muted-foreground',
            children: [
              e.jsx('span', { children: '较昨日 +12%' }),
              e.jsx(h, { size: 'sm', variant: 'outline', children: '查看详情' }),
            ],
          }),
        ],
      }),
  },
  i = {
    render: () =>
      e.jsx('div', {
        className: 'grid gap-4 md:grid-cols-3',
        children: [
          ['待初修', '56', '2 小时内需处理 18 单'],
          ['待精修', '21', '大师精修排队中 6 单'],
          ['退款预警', '3', '全部需要今天复核'],
        ].map(([r, a, s]) =>
          e.jsxs(
            o,
            {
              children: [
                e.jsxs(c, { children: [e.jsx(l, { children: r }), e.jsx(m, { children: a })] }),
                e.jsx(p, { className: 'pt-0 text-sm text-muted-foreground', children: s }),
              ],
            },
            r,
          ),
        ),
      }),
  }
var x, f, u
n.parameters = {
  ...n.parameters,
  docs: {
    ...((x = n.parameters) == null ? void 0 : x.docs),
    source: {
      originalSource: `{
  render: () => <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>今日新增订单</CardTitle>
        <CardDescription>截止 18:00，含待确认与待排期订单</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold">128</div>
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        <span>较昨日 +12%</span>
        <Button size="sm" variant="outline">
          查看详情
        </Button>
      </CardFooter>
    </Card>
}`,
      ...((u = (f = n.parameters) == null ? void 0 : f.docs) == null ? void 0 : u.source),
    },
  },
}
var N, g, j
i.parameters = {
  ...i.parameters,
  docs: {
    ...((N = i.parameters) == null ? void 0 : N.docs),
    source: {
      originalSource: `{
  render: () => <div className="grid gap-4 md:grid-cols-3">
      {[['待初修', '56', '2 小时内需处理 18 单'], ['待精修', '21', '大师精修排队中 6 单'], ['退款预警', '3', '全部需要今天复核']].map(([title, value, description]) => <Card key={title}>
          <CardHeader>
            <CardDescription>{title}</CardDescription>
            <CardTitle>{value}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-sm text-muted-foreground">{description}</CardContent>
        </Card>)}
    </div>
}`,
      ...((j = (g = i.parameters) == null ? void 0 : g.docs) == null ? void 0 : j.source),
    },
  },
}
const I = ['Playground', 'MetricGrid']
export { i as MetricGrid, n as Playground, I as __namedExportsOrder, T as default }

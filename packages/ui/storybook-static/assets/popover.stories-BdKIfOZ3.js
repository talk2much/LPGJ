import './Combination-ClsRP5_w.js'
import './_commonjsHelpers-Cpj98o6Y.js'
import { B as n } from './button-BmWBzknI.js'
import './createLucideIcon-B2YOiVMc.js'
import './index-B-a4IuIt.js'
import './index-Bvak3XBe.js'
import './index-BzdF6lRV.js'
import './index-CPyqUwFc.js'
import './index-CaLkuQvn.js'
import './index-D7IwHnCp.js'
import './index-DK9epJZT.js'
import './index-DVpKUQ5E.js'
import './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import { a as c, b as p, P as r } from './popover-D2VCtLwP.js'
import './utils-DCADjnpI.js'

const S = {
    title: 'Components/Popover',
    component: r,
    parameters: {
      docs: { description: { component: '基础浮层面板，适合轻量筛选、快捷操作和行内补充信息。' } },
    },
  },
  t = {
    render: () =>
      e.jsxs(c, {
        open: !0,
        children: [
          e.jsx(p, {
            asChild: !0,
            children: e.jsx(n, { variant: 'outline', children: '打开浮层' }),
          }),
          e.jsx(r, {
            className: 'w-80',
            children: e.jsxs('div', {
              className: 'space-y-2',
              children: [
                e.jsx('div', { className: 'text-sm font-medium', children: '快捷筛选' }),
                e.jsx('div', {
                  className: 'text-sm text-muted-foreground',
                  children: '适合承载轻量条件，不适合复杂多步骤表单。',
                }),
              ],
            }),
          }),
        ],
      }),
  },
  s = {
    render: () =>
      e.jsxs(c, {
        open: !0,
        children: [
          e.jsx(p, {
            asChild: !0,
            children: e.jsx(n, { variant: 'outline', children: '筛选订单' }),
          }),
          e.jsx(r, {
            align: 'start',
            className: 'w-96',
            children: e.jsxs('div', {
              className: 'space-y-4',
              children: [
                e.jsxs('div', {
                  children: [
                    e.jsx('div', { className: 'text-sm font-medium', children: '订单状态' }),
                    e.jsxs('div', {
                      className: 'mt-2 flex flex-wrap gap-2',
                      children: [
                        e.jsx(n, { size: 'sm', variant: 'secondary', children: '待确认' }),
                        e.jsx(n, { size: 'sm', variant: 'outline', children: '待排期' }),
                        e.jsx(n, { size: 'sm', variant: 'outline', children: '待精修' }),
                      ],
                    }),
                  ],
                }),
                e.jsxs('div', {
                  className: 'flex justify-end gap-2',
                  children: [
                    e.jsx(n, { size: 'sm', variant: 'outline', children: '重置' }),
                    e.jsx(n, { size: 'sm', children: '应用筛选' }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
  }
var o, i, a
t.parameters = {
  ...t.parameters,
  docs: {
    ...((o = t.parameters) == null ? void 0 : o.docs),
    source: {
      originalSource: `{
  render: () => <Popover open>
      <PopoverTrigger asChild>
        <Button variant="outline">打开浮层</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-2">
          <div className="text-sm font-medium">快捷筛选</div>
          <div className="text-sm text-muted-foreground">
            适合承载轻量条件，不适合复杂多步骤表单。
          </div>
        </div>
      </PopoverContent>
    </Popover>
}`,
      ...((a = (i = t.parameters) == null ? void 0 : i.docs) == null ? void 0 : a.source),
    },
  },
}
var m, d, l
s.parameters = {
  ...s.parameters,
  docs: {
    ...((m = s.parameters) == null ? void 0 : m.docs),
    source: {
      originalSource: `{
  render: () => <Popover open>
      <PopoverTrigger asChild>
        <Button variant="outline">筛选订单</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-96">
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium">订单状态</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary">
                待确认
              </Button>
              <Button size="sm" variant="outline">
                待排期
              </Button>
              <Button size="sm" variant="outline">
                待精修
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button size="sm" variant="outline">
              重置
            </Button>
            <Button size="sm">应用筛选</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
}`,
      ...((l = (d = s.parameters) == null ? void 0 : d.docs) == null ? void 0 : l.source),
    },
  },
}
const _ = ['Playground', 'FilterPanel']
export { s as FilterPanel, t as Playground, _ as __namedExportsOrder, S as default }

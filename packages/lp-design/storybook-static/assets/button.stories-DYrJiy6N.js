import './_commonjsHelpers-Cpj98o6Y.js'
import { L as K, B as a } from './button-BmWBzknI.js'
import { c as u } from './createLucideIcon-B2YOiVMc.js'
import './index-CPyqUwFc.js'
import './index-pP6CS22B.js'
import './index-x8NkB57A.js'
import { j as e } from './jsx-runtime-Z5uAzocK.js'
import './utils-DCADjnpI.js'

/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Q = [
    ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
    ['path', { d: 'm9 12 2 2 4-4', key: 'dzmm74' }],
  ],
  $ = u('circle-check', Q)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const U = [
    ['path', { d: 'M12 15V3', key: 'm9g1x1' }],
    ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', key: 'ih7n3h' }],
    ['path', { d: 'm7 10 5 5 5-5', key: 'brsn70' }],
  ],
  E = u('download', U)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const X = [
    [
      'path',
      {
        d: 'M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z',
        key: 'sc7q7i',
      },
    ],
  ],
  q = u('funnel', X)
/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Y = [
    ['path', { d: 'M10 11v6', key: 'nco0om' }],
    ['path', { d: 'M14 11v6', key: 'outv1u' }],
    ['path', { d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', key: 'miytrc' }],
    ['path', { d: 'M3 6h18', key: 'd0wm0j' }],
    ['path', { d: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', key: 'e791ji' }],
  ],
  R = u('trash-2', Y),
  ie = {
    title: 'Components/Button',
    component: a,
    parameters: {
      docs: {
        description: {
          component:
            '通用 Web 基础动作控件。尺寸与颜色统一由 `component.button.*` alias 驱动；交互状态参考 shadcn/ui，并保留当前品牌主色。',
        },
      },
    },
    args: { children: '保存更改', variant: 'default', size: 'default', disabled: !1, loading: !1 },
    argTypes: {
      asChild: { control: !1 },
      className: { control: !1 },
      leadingIcon: { control: !1 },
      trailingIcon: { control: !1 },
      onClick: { action: 'clicked' },
    },
  },
  n = {},
  s = {
    args: {
      children: '导出明细',
      variant: 'outline',
      leadingIcon: e.jsx(E, { className: 'size-4' }),
    },
  },
  r = {
    args: {
      children: '已校验',
      variant: 'secondary',
      trailingIcon: e.jsx($, { className: 'size-4' }),
    },
  },
  t = { args: { children: '稍后处理', variant: 'ghost' } },
  o = {
    args: {
      children: '删除订单',
      variant: 'destructive',
      leadingIcon: e.jsx(R, { className: 'size-4' }),
    },
  },
  i = { args: { children: '查看操作日志', variant: 'link' } },
  c = { args: { children: '提交审核', loading: !0, loadingText: '提交中' } },
  l = {
    args: { children: void 0, 'aria-label': '打开筛选', size: 'icon', variant: 'ghost' },
    render: (J) => e.jsx(a, { ...J, children: e.jsx(q, { className: 'size-4' }) }),
  },
  d = {
    render: () =>
      e.jsxs('div', {
        className: 'flex flex-wrap items-center gap-3',
        children: [
          e.jsx(a, { size: 'sm', children: '行内操作' }),
          e.jsx(a, { size: 'default', children: '默认动作' }),
          e.jsx(a, { size: 'lg', children: '关键确认' }),
          e.jsx(a, {
            'aria-label': '打开筛选',
            size: 'icon',
            variant: 'ghost',
            children: e.jsx(q, { className: 'size-4' }),
          }),
        ],
      }),
  },
  m = {
    render: () =>
      e.jsxs('div', {
        className: 'flex flex-col gap-4',
        children: [
          e.jsxs('div', {
            className: 'flex flex-wrap gap-3',
            children: [
              e.jsx(a, { children: '保存更改' }),
              e.jsx(a, {
                leadingIcon: e.jsx(E, { className: 'size-4' }),
                variant: 'outline',
                children: '导出明细',
              }),
              e.jsx(a, {
                trailingIcon: e.jsx($, { className: 'size-4' }),
                variant: 'secondary',
                children: '已校验',
              }),
              e.jsx(a, {
                leadingIcon: e.jsx(R, { className: 'size-4' }),
                variant: 'destructive',
                children: '删除订单',
              }),
              e.jsx(a, { variant: 'ghost', children: '稍后处理' }),
              e.jsx(a, { variant: 'link', children: '查看日志' }),
            ],
          }),
          e.jsxs('div', {
            className: 'flex flex-wrap gap-3',
            children: [
              e.jsx(a, { loading: !0, children: '提交审核' }),
              e.jsx(a, {
                loading: !0,
                loadingText: '导出中',
                variant: 'outline',
                children: '导出明细',
              }),
              e.jsx(a, { disabled: !0, variant: 'outline', children: '等待选择底片' }),
              e.jsx(a, {
                'aria-label': '加载中',
                size: 'icon',
                variant: 'ghost',
                children: e.jsx(K, { className: 'size-4 animate-spin' }),
              }),
            ],
          }),
        ],
      }),
  }
var p, g, h
n.parameters = {
  ...n.parameters,
  docs: {
    ...((p = n.parameters) == null ? void 0 : p.docs),
    source: {
      originalSource: '{}',
      ...((h = (g = n.parameters) == null ? void 0 : g.docs) == null ? void 0 : h.source),
    },
  },
}
var v, x, z
s.parameters = {
  ...s.parameters,
  docs: {
    ...((v = s.parameters) == null ? void 0 : v.docs),
    source: {
      originalSource: `{
  args: {
    children: '导出明细',
    variant: 'outline',
    leadingIcon: <Download className="size-4" />
  }
}`,
      ...((z = (x = s.parameters) == null ? void 0 : x.docs) == null ? void 0 : z.source),
    },
  },
}
var B, f, j
r.parameters = {
  ...r.parameters,
  docs: {
    ...((B = r.parameters) == null ? void 0 : B.docs),
    source: {
      originalSource: `{
  args: {
    children: '已校验',
    variant: 'secondary',
    trailingIcon: <CheckCircle2 className="size-4" />
  }
}`,
      ...((j = (f = r.parameters) == null ? void 0 : f.docs) == null ? void 0 : j.source),
    },
  },
}
var N, y, k
t.parameters = {
  ...t.parameters,
  docs: {
    ...((N = t.parameters) == null ? void 0 : N.docs),
    source: {
      originalSource: `{
  args: {
    children: '稍后处理',
    variant: 'ghost'
  }
}`,
      ...((k = (y = t.parameters) == null ? void 0 : y.docs) == null ? void 0 : k.source),
    },
  },
}
var I, S, b
o.parameters = {
  ...o.parameters,
  docs: {
    ...((I = o.parameters) == null ? void 0 : I.docs),
    source: {
      originalSource: `{
  args: {
    children: '删除订单',
    variant: 'destructive',
    leadingIcon: <Trash2 className="size-4" />
  }
}`,
      ...((b = (S = o.parameters) == null ? void 0 : S.docs) == null ? void 0 : b.source),
    },
  },
}
var w, C, M
i.parameters = {
  ...i.parameters,
  docs: {
    ...((w = i.parameters) == null ? void 0 : w.docs),
    source: {
      originalSource: `{
  args: {
    children: '查看操作日志',
    variant: 'link'
  }
}`,
      ...((M = (C = i.parameters) == null ? void 0 : C.docs) == null ? void 0 : M.source),
    },
  },
}
var _, L, T
c.parameters = {
  ...c.parameters,
  docs: {
    ...((_ = c.parameters) == null ? void 0 : _.docs),
    source: {
      originalSource: `{
  args: {
    children: '提交审核',
    loading: true,
    loadingText: '提交中'
  }
}`,
      ...((T = (L = c.parameters) == null ? void 0 : L.docs) == null ? void 0 : T.source),
    },
  },
}
var D, O, G
l.parameters = {
  ...l.parameters,
  docs: {
    ...((D = l.parameters) == null ? void 0 : D.docs),
    source: {
      originalSource: `{
  args: {
    children: undefined,
    'aria-label': '打开筛选',
    size: 'icon',
    variant: 'ghost'
  },
  render: (args: ComponentProps<typeof Button>) => <Button {...args}>
      <Filter className="size-4" />
    </Button>
}`,
      ...((G = (O = l.parameters) == null ? void 0 : O.docs) == null ? void 0 : G.source),
    },
  },
}
var A, F, H
d.parameters = {
  ...d.parameters,
  docs: {
    ...((A = d.parameters) == null ? void 0 : A.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">行内操作</Button>
      <Button size="default">默认动作</Button>
      <Button size="lg">关键确认</Button>
      <Button aria-label="打开筛选" size="icon" variant="ghost">
        <Filter className="size-4" />
      </Button>
    </div>
}`,
      ...((H = (F = d.parameters) == null ? void 0 : F.docs) == null ? void 0 : H.source),
    },
  },
}
var P, V, W
m.parameters = {
  ...m.parameters,
  docs: {
    ...((P = m.parameters) == null ? void 0 : P.docs),
    source: {
      originalSource: `{
  render: () => <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-3">
        <Button>保存更改</Button>
        <Button leadingIcon={<Download className="size-4" />} variant="outline">
          导出明细
        </Button>
        <Button trailingIcon={<CheckCircle2 className="size-4" />} variant="secondary">
          已校验
        </Button>
        <Button leadingIcon={<Trash2 className="size-4" />} variant="destructive">
          删除订单
        </Button>
        <Button variant="ghost">稍后处理</Button>
        <Button variant="link">查看日志</Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button loading>提交审核</Button>
        <Button loading loadingText="导出中" variant="outline">
          导出明细
        </Button>
        <Button disabled variant="outline">
          等待选择底片
        </Button>
        <Button aria-label="加载中" size="icon" variant="ghost">
          <Loader2 className="size-4 animate-spin" />
        </Button>
      </div>
    </div>
}`,
      ...((W = (V = m.parameters) == null ? void 0 : V.docs) == null ? void 0 : W.source),
    },
  },
}
const ce = [
  'Playground',
  'OutlineWithIcon',
  'Secondary',
  'Ghost',
  'Destructive',
  'Link',
  'Loading',
  'IconOnly',
  'SizeMatrix',
  'StateGallery',
]
export {
  o as Destructive,
  t as Ghost,
  l as IconOnly,
  i as Link,
  c as Loading,
  s as OutlineWithIcon,
  n as Playground,
  r as Secondary,
  d as SizeMatrix,
  m as StateGallery,
  ce as __namedExportsOrder,
  ie as default,
}

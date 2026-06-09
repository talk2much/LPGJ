import './_commonjsHelpers-Cpj98o6Y.js'
import { f as g } from './form-control-DffThJWw.js'
import { r as f } from './index-pP6CS22B.js'
import { j as a } from './jsx-runtime-Z5uAzocK.js'
import { c as x } from './utils-DCADjnpI.js'

const e = f.forwardRef(({ className: t, type: m, ...c }, u) =>
  a.jsx('input', {
    className: x(g, 'py-1 file:border-0 file:bg-transparent file:text-sm file:font-medium', t),
    ref: u,
    type: m,
    ...c,
  }),
)
e.displayName = 'Input'
e.__docgenInfo = { description: '', methods: [], displayName: 'Input' }
const v = {
    title: 'Components/Input',
    component: e,
    parameters: {
      docs: {
        description: {
          component: '基础单行录入控件，与 Button、SelectTrigger 共用统一 Web 表单基线。',
        },
      },
    },
    args: { placeholder: '请输入客户姓名', disabled: !1 },
  },
  r = {},
  s = {
    render: (t) =>
      a.jsxs('div', {
        className: 'flex max-w-md flex-col gap-4',
        children: [
          a.jsx(e, { ...t }),
          a.jsx(e, { defaultValue: 'LP20260602001（只读）', readOnly: !0 }),
          a.jsx(e, { 'aria-invalid': !0, defaultValue: '格式错误的订单号' }),
          a.jsx(e, { disabled: !0, placeholder: '禁用状态' }),
        ],
      }),
  }
var o, n, l
r.parameters = {
  ...r.parameters,
  docs: {
    ...((o = r.parameters) == null ? void 0 : o.docs),
    source: {
      originalSource: '{}',
      ...((l = (n = r.parameters) == null ? void 0 : n.docs) == null ? void 0 : l.source),
    },
  },
}
var d, p, i
s.parameters = {
  ...s.parameters,
  docs: {
    ...((d = s.parameters) == null ? void 0 : d.docs),
    source: {
      originalSource: `{
  render: args => <div className="flex max-w-md flex-col gap-4">
      <Input {...args} />
      <Input defaultValue="LP20260602001（只读）" readOnly />
      <Input aria-invalid defaultValue="格式错误的订单号" />
      <Input disabled placeholder="禁用状态" />
    </div>
}`,
      ...((i = (p = s.parameters) == null ? void 0 : p.docs) == null ? void 0 : i.source),
    },
  },
}
const N = ['Playground', 'States']
export { r as Playground, s as States, N as __namedExportsOrder, v as default }

import './_commonjsHelpers-Cpj98o6Y.js'
import { a as f } from './form-control-DffThJWw.js'
import { r as x } from './index-pP6CS22B.js'
import { j as a } from './jsx-runtime-Z5uAzocK.js'
import { c as u } from './utils-DCADjnpI.js'

const e = x.forwardRef(({ className: t, ...i }, p) =>
  a.jsx('textarea', { className: u(f, t), ref: p, ...i }),
)
e.displayName = 'Textarea'
e.__docgenInfo = { description: '', methods: [], displayName: 'Textarea' }
const v = {
    title: 'Components/Textarea',
    component: e,
    parameters: {
      docs: { description: { component: '基础多行录入控件，适合备注、审批意见和返修说明。' } },
    },
    args: { placeholder: '请补充返修要求，例如肤色、瑕疵处理和交付时间' },
  },
  r = {},
  s = {
    render: (t) =>
      a.jsxs('div', {
        className: 'flex max-w-xl flex-col gap-4',
        children: [
          a.jsx(e, { ...t }),
          a.jsx(e, {
            defaultValue: '客户希望整体肤色更通透，保留衣服纹理，脸部痘印轻微处理即可。（只读）',
            readOnly: !0,
          }),
          a.jsx(e, { 'aria-invalid': !0, defaultValue: '请尽快处理' }),
          a.jsx(e, { disabled: !0, defaultValue: '该字段当前已禁用' }),
        ],
      }),
  }
var o, l, d
r.parameters = {
  ...r.parameters,
  docs: {
    ...((o = r.parameters) == null ? void 0 : o.docs),
    source: {
      originalSource: '{}',
      ...((d = (l = r.parameters) == null ? void 0 : l.docs) == null ? void 0 : d.source),
    },
  },
}
var n, c, m
s.parameters = {
  ...s.parameters,
  docs: {
    ...((n = s.parameters) == null ? void 0 : n.docs),
    source: {
      originalSource: `{
  render: args => <div className="flex max-w-xl flex-col gap-4">
      <Textarea {...args} />
      <Textarea defaultValue="客户希望整体肤色更通透，保留衣服纹理，脸部痘印轻微处理即可。（只读）" readOnly />
      <Textarea aria-invalid defaultValue="请尽快处理" />
      <Textarea disabled defaultValue="该字段当前已禁用" />
    </div>
}`,
      ...((m = (c = s.parameters) == null ? void 0 : c.docs) == null ? void 0 : m.source),
    },
  },
}
const N = ['Playground', 'States']
export { r as Playground, s as States, N as __namedExportsOrder, v as default }

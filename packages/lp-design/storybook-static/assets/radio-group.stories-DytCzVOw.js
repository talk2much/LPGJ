import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{L as a}from"./label-BzAafRli.js";import{R as o,a as r}from"./radio-group-DJtwmjBZ.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-Bvak3XBe.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./index-DORUpwNd.js";import"./index-BVyG67GP.js";import"./index-DFSIz7IJ.js";import"./index-1WpwHrN4.js";import"./index-WyfESzTi.js";import"./index-HSGD8tvO.js";const V={title:"Components/RadioGroup",component:o,parameters:{docs:{description:{component:"基础单选组控件，适合审批结论、售后方案和互斥决策。"}}}},s={render:()=>e.jsxs(o,{className:"max-w-md",defaultValue:"approve",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"approve",value:"approve"}),e.jsx(a,{htmlFor:"approve",children:"通过申请"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"revise",value:"revise"}),e.jsx(a,{htmlFor:"revise",children:"退回补充信息"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"reject",value:"reject"}),e.jsx(a,{htmlFor:"reject",children:"拒绝处理"})]})]})},i={render:()=>e.jsxs(o,{className:"max-w-md",defaultValue:"approve",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"approve-disabled",value:"approve"}),e.jsx(a,{htmlFor:"approve-disabled",children:"通过申请"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{disabled:!0,id:"reject-disabled",value:"reject"}),e.jsx(a,{htmlFor:"reject-disabled",children:"当前不可选择"})]})]})};var d,t,l;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve" value="approve" />
        <Label htmlFor="approve">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="revise" value="revise" />
        <Label htmlFor="revise">退回补充信息</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem id="reject" value="reject" />
        <Label htmlFor="reject">拒绝处理</Label>
      </div>
    </RadioGroup>
}`,...(l=(t=s.parameters)==null?void 0:t.docs)==null?void 0:l.source}}};var p,m,n;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <RadioGroup className="max-w-md" defaultValue="approve">
      <div className="flex items-center gap-3">
        <RadioGroupItem id="approve-disabled" value="approve" />
        <Label htmlFor="approve-disabled">通过申请</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem disabled id="reject-disabled" value="reject" />
        <Label htmlFor="reject-disabled">当前不可选择</Label>
      </div>
    </RadioGroup>
}`,...(n=(m=i.parameters)==null?void 0:m.docs)==null?void 0:n.source}}};const O=["Playground","DisabledOption"];export{i as DisabledOption,s as Playground,O as __namedExportsOrder,V as default};

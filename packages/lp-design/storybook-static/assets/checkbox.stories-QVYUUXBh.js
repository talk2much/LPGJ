import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{C as r}from"./checkbox-Bpop3AmO.js";import{L as c}from"./label-BzAafRli.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-x8NkB57A.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-WyfESzTi.js";import"./index-1WpwHrN4.js";import"./index-HSGD8tvO.js";import"./utils-DclmTqRz.js";import"./check-NJv94lVM.js";import"./createLucideIcon-B2YOiVMc.js";import"./index-cAPKYzjE.js";import"./index-DQHfBcw3.js";const y={title:"Components/Checkbox",component:r,parameters:{docs:{description:{component:"基础多选勾选控件，适合附加服务、协议确认和可叠加选项。"}}}},s={render:()=>e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"master-retouch"}),e.jsx(c,{htmlFor:"master-retouch",children:"需要大师精修"})]})},a={render:()=>e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{id:"checkbox-default"}),e.jsx(c,{htmlFor:"checkbox-default",children:"默认状态"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{checked:!0,id:"checkbox-checked"}),e.jsx(c,{htmlFor:"checkbox-checked",children:"已勾选"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{"aria-invalid":!0,checked:!0,id:"checkbox-error"}),e.jsx(c,{htmlFor:"checkbox-error",children:"错误态"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(r,{disabled:!0,id:"checkbox-disabled"}),e.jsx(c,{htmlFor:"checkbox-disabled",children:"不可操作"})]})]})};var o,t,i;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">
      <Checkbox id="master-retouch" />
      <Label htmlFor="master-retouch">需要大师精修</Label>
    </div>
}`,...(i=(t=s.parameters)==null?void 0:t.docs)==null?void 0:i.source}}};var d,l,m;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-default" />
        <Label htmlFor="checkbox-default">默认状态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox checked id="checkbox-checked" />
        <Label htmlFor="checkbox-checked">已勾选</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox aria-invalid checked id="checkbox-error" />
        <Label htmlFor="checkbox-error">错误态</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox disabled id="checkbox-disabled" />
        <Label htmlFor="checkbox-disabled">不可操作</Label>
      </div>
    </div>
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const E=["Playground","States"];export{s as Playground,a as States,E as __namedExportsOrder,y as default};

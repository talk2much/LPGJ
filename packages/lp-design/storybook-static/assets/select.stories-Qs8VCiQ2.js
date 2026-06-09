import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{S as n,a as c,b as a,c as s,d as t}from"./select-DgjNcAuH.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-Bvak3XBe.js";import"./index-DORUpwNd.js";import"./index-x8NkB57A.js";import"./index-BVyG67GP.js";import"./index-DedkNpTL.js";import"./index-DFSIz7IJ.js";import"./Combination-De6q_q0s.js";import"./index-DEGk-sHx.js";import"./index-1WpwHrN4.js";import"./index-WyfESzTi.js";import"./index-nV_2EDvK.js";import"./utils-DclmTqRz.js";import"./form-control-DffThJWw.js";import"./createLucideIcon-B2YOiVMc.js";import"./check-NJv94lVM.js";const _={title:"Components/Select",component:n,parameters:{docs:{description:{component:"基础单选下拉控件，适合状态、分类与结构化选项选择。"}}}},l={render:()=>e.jsx("div",{className:"w-72",children:e.jsxs(n,{defaultValue:"pending",children:[e.jsx(c,{children:e.jsx(a,{placeholder:"请选择处理状态"})}),e.jsxs(s,{children:[e.jsx(t,{value:"pending",children:"待处理"}),e.jsx(t,{value:"processing",children:"处理中"}),e.jsx(t,{value:"done",children:"已完成"})]})]})})},r={render:()=>e.jsxs("div",{className:"flex w-80 flex-col gap-4",children:[e.jsxs(n,{children:[e.jsx(c,{children:e.jsx(a,{placeholder:"请选择业务类型"})}),e.jsxs(s,{children:[e.jsx(t,{value:"portrait",children:"肖像"}),e.jsx(t,{value:"travel",children:"旅拍"}),e.jsx(t,{value:"wedding",children:"婚纱"})]})]}),e.jsxs(n,{disabled:!0,children:[e.jsx(c,{children:e.jsx(a,{placeholder:"当前不可选择"})}),e.jsx(s,{children:e.jsx(t,{value:"a",children:"A"})})]})]})};var o,i,d;l.parameters={...l.parameters,docs:{...(o=l.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <div className="w-72">
      <Select defaultValue="pending">
        <SelectTrigger>
          <SelectValue placeholder="请选择处理状态" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pending">待处理</SelectItem>
          <SelectItem value="processing">处理中</SelectItem>
          <SelectItem value="done">已完成</SelectItem>
        </SelectContent>
      </Select>
    </div>
}`,...(d=(i=l.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var m,p,S;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div className="flex w-80 flex-col gap-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="请选择业务类型" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="portrait">肖像</SelectItem>
          <SelectItem value="travel">旅拍</SelectItem>
          <SelectItem value="wedding">婚纱</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="当前不可选择" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
    </div>
}`,...(S=(p=r.parameters)==null?void 0:p.docs)==null?void 0:S.source}}};const O=["Playground","PlaceholderAndDisabled"];export{r as PlaceholderAndDisabled,l as Playground,O as __namedExportsOrder,_ as default};

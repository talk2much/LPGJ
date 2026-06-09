import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{L as i}from"./label-BzAafRli.js";import{S as s}from"./switch-DNBnZssL.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-Bvak3XBe.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./index-DORUpwNd.js";import"./index-WyfESzTi.js";import"./index-1WpwHrN4.js";const N={title:"Components/Switch",component:s,parameters:{docs:{description:{component:"基础开关控件，适合即时生效的布尔状态切换。"}}}},r={render:()=>e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(s,{id:"compare-mode"}),e.jsx(i,{htmlFor:"compare-mode",children:"显示原片对比"})]})},t={render:()=>e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(s,{id:"switch-off"}),e.jsx(i,{htmlFor:"switch-off",children:"关闭"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(s,{checked:!0,id:"switch-on"}),e.jsx(i,{htmlFor:"switch-on",children:"开启"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(s,{disabled:!0,id:"switch-disabled"}),e.jsx(i,{htmlFor:"switch-disabled",children:"禁用"})]})]})};var a,c,o;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">
      <Switch id="compare-mode" />
      <Label htmlFor="compare-mode">显示原片对比</Label>
    </div>
}`,...(o=(c=r.parameters)==null?void 0:c.docs)==null?void 0:o.source}}};var d,m,l;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch id="switch-off" />
        <Label htmlFor="switch-off">关闭</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch checked id="switch-on" />
        <Label htmlFor="switch-on">开启</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch disabled id="switch-disabled" />
        <Label htmlFor="switch-disabled">禁用</Label>
      </div>
    </div>
}`,...(l=(m=t.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};const F=["Playground","States"];export{r as Playground,t as States,F as __namedExportsOrder,N as default};

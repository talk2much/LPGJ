import{Q as C}from"./quota-action-bar-DScx-fvT.js";import"./jsx-runtime-Z5uAzocK.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./fixed-action-bar-DxkEN-dv.js";import"./i18n-provider-DUcMWCgn.js";import"./utils-DclmTqRz.js";import"./button-C6Mkj0Z1.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./createLucideIcon-B2YOiVMc.js";const q={title:"Business/QuotaActionBar",component:C,parameters:{docs:{description:{component:"底片候选配额和启动生产动作栏，只展示启动条件和禁用原因，不判断套餐权益。"}}},args:{actionLabel:"启动大师精修",className:"static shadow-none",onAction:()=>{},requiredCount:5,selectedCount:5,totalUploadCount:120,uploadedCount:120}},r={},e={args:{disabledReason:"还需选择 2 张大师精修候选",selectedCount:3}},o={args:{submitting:!0}},s={args:{error:"启动失败，生产队列暂不可用。"}};var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:"{}",...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};var c,i,m;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    disabledReason: '还需选择 2 张大师精修候选',
    selectedCount: 3
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,d,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    submitting: true
  }
}`,...(u=(d=o.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var l,g,b;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    error: '启动失败，生产队列暂不可用。'
  }
}`,...(b=(g=s.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};const v=["Ready","Disabled","Submitting","Error"];export{e as Disabled,s as Error,r as Ready,o as Submitting,v as __namedExportsOrder,q as default};

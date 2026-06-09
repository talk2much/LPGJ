import{M as l}from"./money-summary-_U_rP78Z.js";import"./jsx-runtime-Z5uAzocK.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./button-C6Mkj0Z1.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";const w={title:"Business/MoneySummary",component:l,parameters:{docs:{description:{component:"资金摘要组件，用于展示余额、冻结、待结算和提现入口，不处理资金规则。"}}},args:{actionLabel:"申请提现",amounts:[{id:"available",label:"可提现余额",value:"¥126,800.00"},{id:"frozen",label:"冻结金额",note:"含 2 笔售后冻结",value:"¥8,420.00"},{id:"settling",label:"待结算",note:"预计 T+1 结算",value:"¥32,160.00"}],onAction:()=>{},title:"商家资金摘要"}},e={},r={args:{disabledReason:"存在未处理售后冻结，暂不可提现。"}},a={args:{loading:!0}};var o,s,t;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(t=(s=e.parameters)==null?void 0:s.docs)==null?void 0:t.source}}};var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    disabledReason: '存在未处理售后冻结，暂不可提现。'
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var d,c,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(p=(c=a.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const x=["Playground","DisabledWithdraw","Loading"];export{r as DisabledWithdraw,a as Loading,e as Playground,x as __namedExportsOrder,w as default};

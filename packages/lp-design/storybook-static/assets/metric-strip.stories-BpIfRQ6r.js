import{M as b}from"./metric-strip-Da6Cnfvh.js";import"./jsx-runtime-Z5uAzocK.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./i18n-provider-DUcMWCgn.js";import"./utils-DclmTqRz.js";const x={title:"Business/MetricStrip",component:b,parameters:{docs:{description:{component:"高密度经营指标条，用于概览、运营大盘、财务大盘和经营分析页面。"}}},args:{metrics:[{id:"orders",label:"今日新增订单",value:"128",unit:"单",trend:"较昨日 +12%"},{id:"gmv",label:"成交金额",value:"¥86,420",trend:"支付转化率 38.2%"},{id:"retouch",label:"待精修",value:"21",unit:"组",trend:"大师精修排队中 6 组"},{id:"risk",label:"风险预警",value:"3",unit:"条",trend:"全部需今日复核"}]}},e={},r={args:{metrics:[{id:"album",label:"相册访问",value:"4,812",trend:"点击查看访问明细",onClick:()=>{}},{id:"favorite",label:"收藏照片",value:"936",trend:"点击查看收藏热力",onClick:()=>{}},{id:"upsell",label:"二销加购",value:"¥18,600",trend:"点击进入二销漏斗",onClick:()=>{}},{id:"refund",label:"退款申请",value:"5",trend:"点击进入售后列表",onClick:()=>{}}]}},n={args:{loading:!0}},a={args:{error:"经营指标同步失败，请稍后重试。"}};var o,i,s;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(s=(i=e.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var t,l,d;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    metrics: [{
      id: 'album',
      label: '相册访问',
      value: '4,812',
      trend: '点击查看访问明细',
      onClick: () => undefined
    }, {
      id: 'favorite',
      label: '收藏照片',
      value: '936',
      trend: '点击查看收藏热力',
      onClick: () => undefined
    }, {
      id: 'upsell',
      label: '二销加购',
      value: '¥18,600',
      trend: '点击进入二销漏斗',
      onClick: () => undefined
    }, {
      id: 'refund',
      label: '退款申请',
      value: '5',
      trend: '点击进入售后列表',
      onClick: () => undefined
    }]
  }
}`,...(d=(l=r.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var c,u,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(m=(u=n.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var p,v,g;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    error: '经营指标同步失败，请稍后重试。'
  }
}`,...(g=(v=a.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};const y=["Playground","ClickableMetrics","Loading","Error"];export{r as ClickableMetrics,a as Error,n as Loading,e as Playground,y as __namedExportsOrder,x as default};

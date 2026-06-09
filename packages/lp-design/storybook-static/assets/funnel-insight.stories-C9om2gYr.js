import{F as u}from"./funnel-insight-CCdHEkqS.js";import"./jsx-runtime-Z5uAzocK.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./utils-DclmTqRz.js";const R={title:"Business/FunnelInsight",component:u,parameters:{docs:{description:{component:"经营漏斗洞察组件，用于展示二销路径、转化率、流失原因和建议动作。"}}},args:{steps:[{id:"visit",label:"访问相册",rate:"100%",value:"4,812"},{id:"favorite",label:"收藏照片",rate:"42.6%",value:"2,050"},{id:"cart",label:"加入购物车",rate:"18.4%",value:"886"}],suggestions:["收藏后 24 小时内发送加购提醒。","对高收藏低加购相册补充限时套餐。"],title:"相册二销漏斗"}},e={},a={args:{steps:[{id:"visit",label:"访问相册",rate:"100%",value:"4,812"},{id:"favorite",dropoffReason:"首次访问后收藏率低于近 7 日均值",label:"收藏照片",rate:"31.2%",value:"1,502"},{id:"pay",dropoffReason:"支付页退出集中在套餐说明区",label:"完成支付",rate:"7.8%",value:"375"}]}},r={args:{loading:!0}};var o,s,t;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(t=(s=e.parameters)==null?void 0:s.docs)==null?void 0:t.source}}};var n,i,l;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    steps: [{
      id: 'visit',
      label: '访问相册',
      rate: '100%',
      value: '4,812'
    }, {
      id: 'favorite',
      dropoffReason: '首次访问后收藏率低于近 7 日均值',
      label: '收藏照片',
      rate: '31.2%',
      value: '1,502'
    }, {
      id: 'pay',
      dropoffReason: '支付页退出集中在套餐说明区',
      label: '完成支付',
      rate: '7.8%',
      value: '375'
    }]
  }
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var p,d,c;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const h=["Playground","WithDropoffReasons","Loading"];export{r as Loading,e as Playground,a as WithDropoffReasons,h as __namedExportsOrder,R as default};

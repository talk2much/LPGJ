import{j as c}from"./jsx-runtime-Z5uAzocK.js";import{B as u}from"./button-C6Mkj0Z1.js";import{P as g}from"./pipeline-progress-CqKnB7ez.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";import"./status-badge-DsPO34br.js";const B={title:"Business/PipelineProgress",component:g,parameters:{docs:{description:{component:"生产管线进度组件，用于展示标准精修和大师精修节点、异常和历史入口。"}}},args:{historyAction:c.jsx(u,{size:"sm",variant:"outline",children:"查看历史"}),nodes:[{id:"upload",label:"底片上传",meta:"120 / 120 已完成",statusLabel:"完成",tone:"neutral"},{id:"standard",label:"标准精修",meta:"预计 2026-06-10 18:00 完成",statusLabel:"进行中",tone:"info"},{id:"master",label:"大师精修",meta:"等待候选确认",statusLabel:"待启动",tone:"warning"}],title:"订单生产进度"}},e={},a={args:{nodes:[{id:"upload",label:"底片上传",meta:"120 / 120 已完成",statusLabel:"完成",tone:"neutral"},{id:"standard",exceptionReason:"精修工单超过预计完成时间 3 小时",label:"标准精修",meta:"原预计 2026-06-10 18:00 完成",statusLabel:"异常",tone:"danger"},{id:"delivery",label:"交付确认",meta:"等待上游完成",statusLabel:"阻塞",tone:"warning"}]}},t={args:{loading:!0}};var n,r,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(s=(r=e.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};var o,i,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    nodes: [{
      id: 'upload',
      label: '底片上传',
      meta: '120 / 120 已完成',
      statusLabel: '完成',
      tone: 'neutral'
    }, {
      id: 'standard',
      exceptionReason: '精修工单超过预计完成时间 3 小时',
      label: '标准精修',
      meta: '原预计 2026-06-10 18:00 完成',
      statusLabel: '异常',
      tone: 'danger'
    }, {
      id: 'delivery',
      label: '交付确认',
      meta: '等待上游完成',
      statusLabel: '阻塞',
      tone: 'warning'
    }]
  }
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var d,m,p;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const R=["Playground","WithException","Loading"];export{t as Loading,e as Playground,a as WithException,R as __namedExportsOrder,B as default};

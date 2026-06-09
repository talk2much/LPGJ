import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{S as o}from"./status-badge-DsPO34br.js";import{a as c}from"./utils-DclmTqRz.js";function d({className:t,historyAction:s,loading:r=!1,nodes:n,title:i,...l}){return e.jsxs("section",{"aria-busy":r||void 0,className:c("rounded-md border bg-background p-4",t),...l,children:[e.jsxs("div",{className:"flex items-center justify-between gap-3",children:[e.jsx("h2",{className:"text-base font-semibold",children:i}),s]}),e.jsx("ol",{className:"mt-4 space-y-3",children:n.map(a=>e.jsxs("li",{className:"rounded-md border p-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsx("span",{className:"font-medium",children:a.label}),e.jsx(o,{label:a.statusLabel,tone:a.tone})]}),a.meta?e.jsx("p",{className:"mt-1 text-sm text-muted-foreground",children:a.meta}):null,a.exceptionReason?e.jsx("p",{className:"mt-1 text-sm text-destructive",children:a.exceptionReason}):null]},a.id))})]})}d.__docgenInfo={description:"用于展示标准精修和大师精修生产管线节点、异常和历史入口的组件。",methods:[],displayName:"PipelineProgress",props:{title:{required:!0,tsType:{name:"string"},description:"管线标题。"},nodes:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 节点唯一标识。 */
  id: string
  /** 节点名称。 */
  label: string
  /** 节点状态文案。 */
  statusLabel: string
  /** 节点视觉语义。 */
  tone?: StatusBadgeTone
  /** 预计完成时间或补充说明。 */
  meta?: React.ReactNode
  /** 异常原因。 */
  exceptionReason?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"节点唯一标识。"},{key:"label",value:{name:"string",required:!0},description:"节点名称。"},{key:"statusLabel",value:{name:"string",required:!0},description:"节点状态文案。"},{key:"tone",value:{name:"union",raw:"'neutral' | 'success' | 'warning' | 'danger' | 'info'",elements:[{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"}],required:!1},description:"节点视觉语义。"},{key:"meta",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"预计完成时间或补充说明。"},{key:"exceptionReason",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"异常原因。"}]}}],raw:"PipelineProgressNode[]"},description:"管线节点列表。"},historyAction:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"历史入口。"},loading:{required:!1,tsType:{name:"boolean"},description:"是否正在加载。",defaultValue:{value:"false",computed:!1}}}};export{d as P};

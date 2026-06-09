import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{a as o}from"./utils-DclmTqRz.js";function c({className:r,loading:s=!1,steps:d,suggestions:n=[],title:i,...l}){return e.jsxs("section",{"aria-busy":s||void 0,className:o("rounded-md border bg-background p-4",r),...l,children:[e.jsx("h2",{className:"text-base font-semibold",children:i}),e.jsx("ol",{className:"mt-4 grid gap-3 sm:grid-cols-3",children:d.map(a=>{const t=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"text-sm text-muted-foreground",children:a.label}),e.jsx("strong",{className:"mt-1 block text-xl",children:a.value}),a.rate?e.jsx("span",{className:"text-xs text-muted-foreground",children:a.rate}):null,a.dropoffReason?e.jsx("span",{className:"mt-2 block text-xs text-destructive",children:a.dropoffReason}):null]});return e.jsx("li",{children:a.onClick?e.jsx("button",{className:"w-full rounded-md border p-3 text-left",onClick:a.onClick,type:"button",children:t}):e.jsx("div",{className:"rounded-md border p-3",children:t})},a.id)})}),n.length>0?e.jsx("ul",{className:"mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground",children:n.map((a,t)=>e.jsx("li",{children:a},t))}):null]})}c.__docgenInfo={description:"用于展示二销漏斗层级、流失原因和建议动作的经营洞察组件。",methods:[],displayName:"FunnelInsight",props:{title:{required:!0,tsType:{name:"string"},description:"漏斗标题。"},steps:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 漏斗步骤标识。 */
  id: string
  /** 漏斗步骤名称。 */
  label: string
  /** 步骤数值。 */
  value: React.ReactNode
  /** 转化率说明。 */
  rate?: React.ReactNode
  /** 流失原因。 */
  dropoffReason?: React.ReactNode
  /** 点击步骤回调。 */
  onClick?: () => void
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"漏斗步骤标识。"},{key:"label",value:{name:"string",required:!0},description:"漏斗步骤名称。"},{key:"value",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!0},description:"步骤数值。"},{key:"rate",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"转化率说明。"},{key:"dropoffReason",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"流失原因。"},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"点击步骤回调。"}]}}],raw:"FunnelInsightStep[]"},description:"漏斗步骤。"},suggestions:{required:!1,tsType:{name:"Array",elements:[{name:"ReactReactNode",raw:"React.ReactNode"}],raw:"React.ReactNode[]"},description:"建议动作列表。",defaultValue:{value:"[]",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"是否正在加载。",defaultValue:{value:"false",computed:!1}}}};export{c as F};

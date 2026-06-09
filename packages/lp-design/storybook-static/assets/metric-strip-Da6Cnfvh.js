import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{u}from"./i18n-provider-DUcMWCgn.js";import{a as m}from"./utils-DclmTqRz.js";function p(a){const{t:s}=u(),{className:i,error:t,label:d=s("metricStrip.label"),loading:o=!1,metrics:l,...c}=a;return e.jsxs("section",{"aria-busy":o||void 0,"aria-label":d,className:m("grid gap-3 sm:grid-cols-2 xl:grid-cols-4",i),...c,children:[t?e.jsx("div",{className:"rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive",children:t}):null,l.map(r=>{const n=e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"text-sm text-muted-foreground",children:r.label}),e.jsxs("div",{className:"mt-2 flex items-baseline gap-1",children:[e.jsx("span",{className:"text-2xl font-semibold text-foreground",children:r.value}),r.unit?e.jsx("span",{className:"text-sm text-muted-foreground",children:r.unit}):null]}),r.trend?e.jsx("div",{className:"mt-2 text-xs text-muted-foreground",children:r.trend}):null]});return r.onClick?e.jsx("button",{className:"rounded-md border bg-background p-4 text-left transition-colors hover:bg-muted/40",onClick:r.onClick,type:"button",children:n},r.id):e.jsx("div",{className:"rounded-md border bg-background p-4",children:n},r.id)})]})}p.__docgenInfo={description:"用于概览、运营大盘、财务和经营分析页面展示关键指标的组件。",methods:[],displayName:"MetricStrip",props:{metrics:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 指标唯一标识。 */
  id: string
  /** 指标名称。 */
  label: string
  /** 指标数值。 */
  value: React.ReactNode
  /** 指标单位。 */
  unit?: string
  /** 趋势或对比说明。 */
  trend?: React.ReactNode
  /** 点击指标回调。 */
  onClick?: () => void
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"指标唯一标识。"},{key:"label",value:{name:"string",required:!0},description:"指标名称。"},{key:"value",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!0},description:"指标数值。"},{key:"unit",value:{name:"string",required:!1},description:"指标单位。"},{key:"trend",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"趋势或对比说明。"},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"点击指标回调。"}]}}],raw:"MetricStripItem[]"},description:"指标列表。"},label:{required:!1,tsType:{name:"string"},description:"指标区可访问名称。"},loading:{required:!1,tsType:{name:"boolean"},description:"是否正在加载指标。"},error:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"指标加载失败说明。"}}};export{p as M};

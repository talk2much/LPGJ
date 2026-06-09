import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{B as t}from"./button-C6Mkj0Z1.js";import{u as f}from"./i18n-provider-DUcMWCgn.js";import{a as v}from"./utils-DclmTqRz.js";function x(l){const{t:n}=f(),{browseLabel:u=n("upload.browse"),className:m,disabled:p=!1,disabledReason:s,dragging:c=!1,items:i=[],onBrowse:g,onRemoveItem:o,onRetryItem:d,uploading:a=!1,...y}=l,b=p||a||!!s;return e.jsxs("div",{"aria-busy":a||void 0,"aria-label":n("upload.region"),className:v("space-y-3 rounded-md border border-dashed bg-background p-4",c&&"border-primary bg-primary/5",m),role:"region",...y,children:[e.jsxs("div",{className:"space-y-2 text-center",children:[e.jsx("p",{className:"text-sm font-medium text-foreground",children:n("upload.prompt")}),s?e.jsx("p",{className:"text-sm text-muted-foreground",children:s}):null,e.jsx(t,{disabled:b,loading:a,onClick:g,variant:"outline",children:u})]}),i.length>0?e.jsx("ul",{className:"space-y-2",children:i.map(r=>e.jsxs("li",{className:"rounded-md border p-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"truncate text-sm font-medium",children:r.name}),e.jsx("p",{className:"text-xs text-muted-foreground",children:r.statusLabel}),r.error?e.jsx("p",{className:"text-xs text-destructive",children:r.error}):null]}),e.jsxs("div",{className:"flex shrink-0 gap-2",children:[r.error&&d?e.jsx(t,{onClick:()=>d(r),size:"sm",variant:"outline",children:n("common.retry")}):null,o?e.jsx(t,{onClick:()=>o(r),size:"sm",variant:"ghost",children:n("upload.remove")}):null]})]}),typeof r.progress=="number"?e.jsx("div",{className:"mt-2 h-2 rounded-full bg-muted",children:e.jsx("div",{className:"h-full rounded-full bg-primary",style:{width:`${r.progress}%`}})}):null]},r.id))}):null]})}x.__docgenInfo={description:"用于商家底片批量上传入口、上传队列和失败重试摘要的组件。",methods:[],displayName:"UploadDropzone",props:{items:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 上传项唯一标识。 */
  id: string
  /** 文件名称。 */
  name: string
  /** 上传状态文案。 */
  statusLabel: string
  /** 上传进度百分比。 */
  progress?: number
  /** 上传失败原因。 */
  error?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"上传项唯一标识。"},{key:"name",value:{name:"string",required:!0},description:"文件名称。"},{key:"statusLabel",value:{name:"string",required:!0},description:"上传状态文案。"},{key:"progress",value:{name:"number",required:!1},description:"上传进度百分比。"},{key:"error",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"上传失败原因。"}]}}],raw:"UploadDropzoneItem[]"},description:"上传队列。"},browseLabel:{required:!1,tsType:{name:"string"},description:"选择文件按钮文案。"},disabled:{required:!1,tsType:{name:"boolean"},description:"是否禁用上传入口。"},disabledReason:{required:!1,tsType:{name:"string"},description:"禁用原因。"},dragging:{required:!1,tsType:{name:"boolean"},description:"是否处于拖拽态。"},uploading:{required:!1,tsType:{name:"boolean"},description:"是否正在上传。"},onBrowse:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"选择文件回调。"},onRetryItem:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: UploadDropzoneItem) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** 上传项唯一标识。 */
  id: string
  /** 文件名称。 */
  name: string
  /** 上传状态文案。 */
  statusLabel: string
  /** 上传进度百分比。 */
  progress?: number
  /** 上传失败原因。 */
  error?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"上传项唯一标识。"},{key:"name",value:{name:"string",required:!0},description:"文件名称。"},{key:"statusLabel",value:{name:"string",required:!0},description:"上传状态文案。"},{key:"progress",value:{name:"number",required:!1},description:"上传进度百分比。"},{key:"error",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"上传失败原因。"}]}},name:"item"}],return:{name:"void"}}},description:"重试上传项回调。"},onRemoveItem:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: UploadDropzoneItem) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** 上传项唯一标识。 */
  id: string
  /** 文件名称。 */
  name: string
  /** 上传状态文案。 */
  statusLabel: string
  /** 上传进度百分比。 */
  progress?: number
  /** 上传失败原因。 */
  error?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"上传项唯一标识。"},{key:"name",value:{name:"string",required:!0},description:"文件名称。"},{key:"statusLabel",value:{name:"string",required:!0},description:"上传状态文案。"},{key:"progress",value:{name:"number",required:!1},description:"上传进度百分比。"},{key:"error",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"上传失败原因。"}]}},name:"item"}],return:{name:"void"}}},description:"移除上传项回调。"}}};export{x as U};

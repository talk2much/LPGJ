import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{r as u}from"./index-pP6CS22B.js";import{u as c}from"./i18n-provider-DUcMWCgn.js";import{a as m}from"./utils-DclmTqRz.js";import{B as p}from"./button-C6Mkj0Z1.js";function d({action:n,primary:a=!1}){const i=u.useId(),{t:r}=c();return e.jsxs(e.Fragment,{children:[e.jsx(p,{"aria-describedby":n.disabledReason?i:void 0,disabled:n.disabled,loading:n.loading,loadingText:r("common.processing"),onClick:n.onClick,size:a?"default":"sm",variant:n.variant??(a?"default":"outline"),children:n.label}),n.disabledReason?e.jsx("span",{className:"sr-only",id:i,children:n.disabledReason}):null]})}function v({className:n,error:a,primaryAction:i,secondaryActions:r=[],summary:t,...o}){return e.jsx("div",{className:m("fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 px-4 py-3 shadow-lg backdrop-blur",n),...o,children:e.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",children:[e.jsxs("div",{className:"min-w-0 space-y-1",children:[t?e.jsx("div",{className:"text-sm font-medium text-foreground",children:t}):null,a?e.jsx("div",{className:"text-sm text-destructive",children:a}):null]}),e.jsxs("div",{className:"flex shrink-0 flex-wrap items-center gap-2",children:[r.map((s,l)=>e.jsx(d,{action:s},s.id??`${s.label}-${l}`)),e.jsx(d,{action:i,primary:!0})]})]})})}v.__docgenInfo={description:"用于保存栏、批量操作栏和配额操作栏的页面底部固定操作区。",methods:[],displayName:"FixedActionBar",props:{summary:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"左侧摘要信息。"},primaryAction:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  /** 操作稳定标识，用于同名操作列表。 */
  id?: string
  /** 操作文案。 */
  label: string
  /** 点击操作回调。 */
  onClick: () => void
  /** 是否禁用操作。 */
  disabled?: boolean
  /** 禁用时向辅助技术说明的原因。 */
  disabledReason?: string
  /** 是否展示提交中状态。 */
  loading?: boolean
  /** 按钮视觉语义。 */
  variant?: ButtonProps['variant']
}`,signature:{properties:[{key:"id",value:{name:"string",required:!1},description:"操作稳定标识，用于同名操作列表。"},{key:"label",value:{name:"string",required:!0},description:"操作文案。"},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0},description:"点击操作回调。"},{key:"disabled",value:{name:"boolean",required:!1},description:"是否禁用操作。"},{key:"disabledReason",value:{name:"string",required:!1},description:"禁用时向辅助技术说明的原因。"},{key:"loading",value:{name:"boolean",required:!1},description:"是否展示提交中状态。"},{key:"variant",value:{name:"intersection['variant']",raw:"ButtonProps['variant']",required:!1},description:"按钮视觉语义。"}]}},description:"主操作配置。"},secondaryActions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 操作稳定标识，用于同名操作列表。 */
  id?: string
  /** 操作文案。 */
  label: string
  /** 点击操作回调。 */
  onClick: () => void
  /** 是否禁用操作。 */
  disabled?: boolean
  /** 禁用时向辅助技术说明的原因。 */
  disabledReason?: string
  /** 是否展示提交中状态。 */
  loading?: boolean
  /** 按钮视觉语义。 */
  variant?: ButtonProps['variant']
}`,signature:{properties:[{key:"id",value:{name:"string",required:!1},description:"操作稳定标识，用于同名操作列表。"},{key:"label",value:{name:"string",required:!0},description:"操作文案。"},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0},description:"点击操作回调。"},{key:"disabled",value:{name:"boolean",required:!1},description:"是否禁用操作。"},{key:"disabledReason",value:{name:"string",required:!1},description:"禁用时向辅助技术说明的原因。"},{key:"loading",value:{name:"boolean",required:!1},description:"是否展示提交中状态。"},{key:"variant",value:{name:"intersection['variant']",raw:"ButtonProps['variant']",required:!1},description:"按钮视觉语义。"}]}}],raw:"FixedActionBarAction[]"},description:"次要操作列表。",defaultValue:{value:"[]",computed:!1}},error:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"当前操作区错误提示。"}}};export{v as F};

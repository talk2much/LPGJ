import{j as n}from"./jsx-runtime-Z5uAzocK.js";import{S as m}from"./status-badge-DsPO34br.js";import{u as b}from"./i18n-provider-DUcMWCgn.js";import{a as p}from"./utils-DclmTqRz.js";function g({assets:s,className:r,emptyState:d,errorState:l,loading:u=!1,onPreviewPhoto:i,onSelectPhoto:t,...c}){const{t:a}=b();return l?n.jsx("div",{className:r,children:l}):s.length===0&&d?n.jsx("div",{className:r,children:d}):n.jsx("div",{"aria-busy":u||void 0,className:p("grid gap-3 sm:grid-cols-2 lg:grid-cols-4",r),...c,children:s.map(e=>{const o=`${e.id}-disabled-reason`;return n.jsxs("figure",{className:"overflow-hidden rounded-md border bg-background",children:[n.jsx("button",{className:"block aspect-[4/3] w-full bg-muted",onClick:()=>i==null?void 0:i(e),type:"button",children:n.jsx("img",{alt:e.thumbnailAlt,className:"size-full object-cover",src:e.thumbnailSrc})}),n.jsxs("figcaption",{className:"space-y-2 p-3",children:[n.jsxs("div",{className:"flex items-center justify-between gap-2",children:[n.jsx("span",{className:"text-sm font-medium",children:e.assetTypeLabel}),n.jsx(m,{label:e.statusLabel,tone:e.disabled?"warning":"neutral"})]}),n.jsxs("div",{className:"flex flex-wrap gap-2 text-xs text-muted-foreground",children:[e.inAlbum?n.jsx("span",{children:a("photo.inAlbum")}):null,e.starred?n.jsx("span",{children:a("photo.starred")}):null,e.meta]}),n.jsx("button",{"aria-describedby":e.disabledReason?o:void 0,"aria-pressed":e.selected,className:"w-full rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60",disabled:e.disabled,onClick:()=>t==null?void 0:t(e),type:"button",children:e.selected?a("photo.selected"):a("photo.select")}),e.disabledReason?n.jsx("p",{className:"text-xs text-muted-foreground",id:o,children:e.disabledReason}):null]})]},e.id)})})}g.__docgenInfo={description:"用于底片、标准精修和大师精修资产查看、选择和预览的照片资产网格。",methods:[],displayName:"PhotoAssetGrid",props:{assets:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** 照片资产唯一标识。 */
  id: string
  /** 缩略图地址。 */
  thumbnailSrc: string
  /** 缩略图替代说明。 */
  thumbnailAlt: string
  /** 资产类型文案。 */
  assetTypeLabel: string
  /** 处理状态文案。 */
  statusLabel: string
  /** 是否已选择。 */
  selected?: boolean
  /** 是否不可选择。 */
  disabled?: boolean
  /** 不可选择原因。 */
  disabledReason?: string
  /** 是否已加入相册。 */
  inAlbum?: boolean
  /** 是否标记为候选或星标。 */
  starred?: boolean
  /** 补充信息。 */
  meta?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"照片资产唯一标识。"},{key:"thumbnailSrc",value:{name:"string",required:!0},description:"缩略图地址。"},{key:"thumbnailAlt",value:{name:"string",required:!0},description:"缩略图替代说明。"},{key:"assetTypeLabel",value:{name:"string",required:!0},description:"资产类型文案。"},{key:"statusLabel",value:{name:"string",required:!0},description:"处理状态文案。"},{key:"selected",value:{name:"boolean",required:!1},description:"是否已选择。"},{key:"disabled",value:{name:"boolean",required:!1},description:"是否不可选择。"},{key:"disabledReason",value:{name:"string",required:!1},description:"不可选择原因。"},{key:"inAlbum",value:{name:"boolean",required:!1},description:"是否已加入相册。"},{key:"starred",value:{name:"boolean",required:!1},description:"是否标记为候选或星标。"},{key:"meta",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"补充信息。"}]}}],raw:"PhotoAssetGridItem[]"},description:"照片资产列表。"},loading:{required:!1,tsType:{name:"boolean"},description:"是否正在加载。",defaultValue:{value:"false",computed:!1}},emptyState:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"空态内容。"},errorState:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"错误态内容。"},onSelectPhoto:{required:!1,tsType:{name:"signature",type:"function",raw:"(asset: PhotoAssetGridItem) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** 照片资产唯一标识。 */
  id: string
  /** 缩略图地址。 */
  thumbnailSrc: string
  /** 缩略图替代说明。 */
  thumbnailAlt: string
  /** 资产类型文案。 */
  assetTypeLabel: string
  /** 处理状态文案。 */
  statusLabel: string
  /** 是否已选择。 */
  selected?: boolean
  /** 是否不可选择。 */
  disabled?: boolean
  /** 不可选择原因。 */
  disabledReason?: string
  /** 是否已加入相册。 */
  inAlbum?: boolean
  /** 是否标记为候选或星标。 */
  starred?: boolean
  /** 补充信息。 */
  meta?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"照片资产唯一标识。"},{key:"thumbnailSrc",value:{name:"string",required:!0},description:"缩略图地址。"},{key:"thumbnailAlt",value:{name:"string",required:!0},description:"缩略图替代说明。"},{key:"assetTypeLabel",value:{name:"string",required:!0},description:"资产类型文案。"},{key:"statusLabel",value:{name:"string",required:!0},description:"处理状态文案。"},{key:"selected",value:{name:"boolean",required:!1},description:"是否已选择。"},{key:"disabled",value:{name:"boolean",required:!1},description:"是否不可选择。"},{key:"disabledReason",value:{name:"string",required:!1},description:"不可选择原因。"},{key:"inAlbum",value:{name:"boolean",required:!1},description:"是否已加入相册。"},{key:"starred",value:{name:"boolean",required:!1},description:"是否标记为候选或星标。"},{key:"meta",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"补充信息。"}]}},name:"asset"}],return:{name:"void"}}},description:"选择照片回调。"},onPreviewPhoto:{required:!1,tsType:{name:"signature",type:"function",raw:"(asset: PhotoAssetGridItem) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** 照片资产唯一标识。 */
  id: string
  /** 缩略图地址。 */
  thumbnailSrc: string
  /** 缩略图替代说明。 */
  thumbnailAlt: string
  /** 资产类型文案。 */
  assetTypeLabel: string
  /** 处理状态文案。 */
  statusLabel: string
  /** 是否已选择。 */
  selected?: boolean
  /** 是否不可选择。 */
  disabled?: boolean
  /** 不可选择原因。 */
  disabledReason?: string
  /** 是否已加入相册。 */
  inAlbum?: boolean
  /** 是否标记为候选或星标。 */
  starred?: boolean
  /** 补充信息。 */
  meta?: React.ReactNode
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0},description:"照片资产唯一标识。"},{key:"thumbnailSrc",value:{name:"string",required:!0},description:"缩略图地址。"},{key:"thumbnailAlt",value:{name:"string",required:!0},description:"缩略图替代说明。"},{key:"assetTypeLabel",value:{name:"string",required:!0},description:"资产类型文案。"},{key:"statusLabel",value:{name:"string",required:!0},description:"处理状态文案。"},{key:"selected",value:{name:"boolean",required:!1},description:"是否已选择。"},{key:"disabled",value:{name:"boolean",required:!1},description:"是否不可选择。"},{key:"disabledReason",value:{name:"string",required:!1},description:"不可选择原因。"},{key:"inAlbum",value:{name:"boolean",required:!1},description:"是否已加入相册。"},{key:"starred",value:{name:"boolean",required:!1},description:"是否标记为候选或星标。"},{key:"meta",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1},description:"补充信息。"}]}},name:"asset"}],return:{name:"void"}}},description:"预览照片回调。"}}};export{g as P};

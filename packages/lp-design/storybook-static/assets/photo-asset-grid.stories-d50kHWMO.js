import{j as S}from"./jsx-runtime-Z5uAzocK.js";import{E as b}from"./empty-state-nkFXItcV.js";import{E as h}from"./error-state-BH2LisaC.js";import{P as x}from"./photo-asset-grid-B0wFII9M.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./utils-DclmTqRz.js";import"./button-C6Mkj0Z1.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./createLucideIcon-B2YOiVMc.js";import"./i18n-provider-DUcMWCgn.js";import"./status-badge-DsPO34br.js";const E=encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop stop-color="#f97316"/>
      <stop offset="1" stop-color="#0f766e"/>
    </linearGradient>
  </defs>
  <rect width="640" height="480" fill="url(#g)"/>
  <circle cx="492" cy="116" r="54" fill="#fff7ed" opacity=".82"/>
  <path d="M0 390 160 230l92 92 92-114 296 236v36H0z" fill="#0f172a" opacity=".45"/>
</svg>
`),t=`data:image/svg+xml,${E}`,C={title:"Business/PhotoAssetGrid",component:x,parameters:{docs:{description:{component:"照片资产网格，用于底片、标准精修和大师精修资产查看、选择和预览。"}}},args:{assets:[{id:"raw-1",assetTypeLabel:"底片",inAlbum:!0,meta:"RAW-001",selected:!0,starred:!0,statusLabel:"已入册",thumbnailAlt:"海边旅拍底片 001",thumbnailSrc:t},{id:"raw-2",assetTypeLabel:"标准精修",meta:"STD-018",statusLabel:"精修中",thumbnailAlt:"海边旅拍标准精修 018",thumbnailSrc:t},{id:"raw-3",assetTypeLabel:"大师精修",disabled:!0,disabledReason:"套餐候选数量已达上限",meta:"MST-009",statusLabel:"不可选",thumbnailAlt:"海边旅拍大师精修 009",thumbnailSrc:t},{id:"raw-4",assetTypeLabel:"底片",meta:"RAW-024",statusLabel:"待选择",thumbnailAlt:"海边旅拍底片 024",thumbnailSrc:t}],onPreviewPhoto:()=>{},onSelectPhoto:()=>{}}},e={},r={args:{assets:[],emptyState:S.jsx(b,{description:"上传底片后，系统会在这里展示可选择的资产。",title:"暂无照片资产"})}},s={args:{errorState:S.jsx(h,{onRetry:()=>{},reason:"照片资产同步失败，请稍后重试。",title:"资产加载失败"})}},a={args:{loading:!0}};var o,i,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};var m,p,d;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    assets: [],
    emptyState: <EmptyState description="上传底片后，系统会在这里展示可选择的资产。" title="暂无照片资产" />
  }
}`,...(d=(p=r.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var c,l,u;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    errorState: <ErrorState onRetry={() => undefined} reason="照片资产同步失败，请稍后重试。" title="资产加载失败" />
  }
}`,...(u=(l=s.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,f,y;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};const D=["Playground","Empty","Error","Loading"];export{r as Empty,s as Error,a as Loading,e as Playground,D as __namedExportsOrder,C as default};

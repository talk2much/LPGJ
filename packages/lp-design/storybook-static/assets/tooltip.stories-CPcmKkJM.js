import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{B as i}from"./button-C6Mkj0Z1.js";import{T as o,a as n,b as t,c as y}from"./tooltip-C3pVTz2W.js";import{c as N}from"./createLucideIcon-B2YOiVMc.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-DedkNpTL.js";import"./index-DFSIz7IJ.js";import"./index-DEGk-sHx.js";import"./index-1WpwHrN4.js";import"./index-HSGD8tvO.js";import"./index-nV_2EDvK.js";/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],b=N("info",B),H={title:"Components/Tooltip",component:o,parameters:{docs:{description:{component:"基础提示浮层，交互和动画参考 shadcn/ui 的 Tooltip，用于 hover 或键盘 focus 时展示短说明。"}}},decorators:[C=>e.jsx(y,{children:e.jsx("div",{className:"flex min-h-32 items-center justify-center p-8",children:e.jsx(C,{})})})]},r={render:()=>e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"悬停查看说明"})}),e.jsx(o,{children:"仅管理员可修改结算规则"})]})},s={render:()=>e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsx("div",{}),e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"上方"})}),e.jsx(o,{side:"top",children:"顶部提示"})]}),e.jsx("div",{}),e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"左侧"})}),e.jsx(o,{side:"left",children:"左侧提示"})]}),e.jsx("div",{className:"flex items-center justify-center",children:e.jsx("span",{className:"inline-flex size-9 items-center justify-center rounded-full border bg-background",children:e.jsx(b,{className:"size-4 text-muted-foreground"})})}),e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"右侧"})}),e.jsx(o,{side:"right",children:"右侧提示"})]}),e.jsx("div",{}),e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx(i,{variant:"outline",children:"下方"})}),e.jsx(o,{side:"bottom",children:"底部提示"})]}),e.jsx("div",{})]})},l={render:()=>e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx("span",{className:"inline-flex",children:e.jsx(i,{disabled:!0,children:"提交审核"})})}),e.jsx(o,{children:"请先补齐客户手机号与拍摄档期"})]})},d={render:()=>e.jsxs(n,{children:[e.jsx(t,{asChild:!0,children:e.jsx("button",{className:"inline-flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",type:"button",children:e.jsx(b,{className:"size-4"})})}),e.jsx(o,{children:"支持 hover，也支持键盘 focus 触发"})]})};var a,c,p;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">悬停查看说明</Button>
      </TooltipTrigger>
      <TooltipContent>仅管理员可修改结算规则</TooltipContent>
    </Tooltip>
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var u,m,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-3 gap-4">
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">上方</Button>
        </TooltipTrigger>
        <TooltipContent side="top">顶部提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">左侧</Button>
        </TooltipTrigger>
        <TooltipContent side="left">左侧提示</TooltipContent>
      </Tooltip>
      <div className="flex items-center justify-center">
        <span className="inline-flex size-9 items-center justify-center rounded-full border bg-background">
          <Info className="size-4 text-muted-foreground" />
        </span>
      </div>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">右侧</Button>
        </TooltipTrigger>
        <TooltipContent side="right">右侧提示</TooltipContent>
      </Tooltip>
      <div />
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">下方</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">底部提示</TooltipContent>
      </Tooltip>
      <div />
    </div>
}`,...(g=(m=s.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var T,x,h;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <Button disabled>提交审核</Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>请先补齐客户手机号与拍摄档期</TooltipContent>
    </Tooltip>
}`,...(h=(x=l.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var j,f,v;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <Tooltip>
      <TooltipTrigger asChild>
        <button className="inline-flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" type="button">
          <Info className="size-4" />
        </button>
      </TooltipTrigger>
      <TooltipContent>支持 hover，也支持键盘 focus 触发</TooltipContent>
    </Tooltip>
}`,...(v=(f=d.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};const J=["Playground","FourSides","DisabledReason","KeyboardFocus"];export{l as DisabledReason,s as FourSides,d as KeyboardFocus,r as Playground,J as __namedExportsOrder,H as default};

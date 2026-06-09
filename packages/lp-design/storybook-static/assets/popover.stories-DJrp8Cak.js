import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{B as s}from"./button-C6Mkj0Z1.js";import{P as i,a as p,b as v,c as r}from"./popover-DNzUC5pM.js";import{X as u}from"./x-CGqRDkaV.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-DedkNpTL.js";import"./index-DFSIz7IJ.js";import"./Combination-De6q_q0s.js";import"./index-DEGk-sHx.js";import"./index-1WpwHrN4.js";import"./index-HSGD8tvO.js";const O={title:"Components/Popover",component:i,parameters:{docs:{description:{component:"基础浮层面板，适合轻量筛选、快捷操作和行内补充信息。"}}}},n={render:()=>e.jsxs(p,{children:[e.jsx(v,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"打开浮层"})}),e.jsx(i,{className:"w-80",children:e.jsx("div",{className:"space-y-3",children:e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-sm font-medium",children:"快捷筛选"}),e.jsx("div",{className:"text-sm text-muted-foreground",children:"适合承载轻量条件，不适合复杂多步骤表单。"})]}),e.jsx(r,{asChild:!0,children:e.jsx(s,{"aria-label":"关闭浮层",size:"icon",variant:"ghost",children:e.jsx(u,{className:"size-4"})})})]})})})]})},t={render:()=>e.jsxs(p,{children:[e.jsx(v,{asChild:!0,children:e.jsx(s,{variant:"outline",children:"筛选订单"})}),e.jsx(i,{align:"start",className:"w-96",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-sm font-medium",children:"订单状态"}),e.jsxs("div",{className:"mt-2 flex flex-wrap gap-2",children:[e.jsx(s,{size:"sm",variant:"secondary",children:"待确认"}),e.jsx(s,{size:"sm",variant:"outline",children:"待排期"}),e.jsx(s,{size:"sm",variant:"outline",children:"待精修"})]})]}),e.jsxs("div",{className:"flex justify-end gap-2",children:[e.jsx(r,{asChild:!0,children:e.jsx(s,{size:"sm",variant:"outline",children:"重置"})}),e.jsx(r,{asChild:!0,children:e.jsx(s,{size:"sm",children:"应用筛选"})})]})]})})]})};var o,a,l;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">打开浮层</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-medium">快捷筛选</div>
              <div className="text-sm text-muted-foreground">
                适合承载轻量条件，不适合复杂多步骤表单。
              </div>
            </div>
            <PopoverClose asChild>
              <Button aria-label="关闭浮层" size="icon" variant="ghost">
                <X className="size-4" />
              </Button>
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
}`,...(l=(a=n.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var d,m,c;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">筛选订单</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-96">
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium">订单状态</div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary">
                待确认
              </Button>
              <Button size="sm" variant="outline">
                待排期
              </Button>
              <Button size="sm" variant="outline">
                待精修
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <PopoverClose asChild>
              <Button size="sm" variant="outline">
                重置
              </Button>
            </PopoverClose>
            <PopoverClose asChild>
              <Button size="sm">应用筛选</Button>
            </PopoverClose>
          </div>
        </div>
      </PopoverContent>
    </Popover>
}`,...(c=(m=t.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};const R=["Playground","FilterPanel"];export{t as FilterPanel,n as Playground,R as __namedExportsOrder,O as default};

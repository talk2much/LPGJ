import{j as r}from"./jsx-runtime-Z5uAzocK.js";import{B as e}from"./button-C6Mkj0Z1.js";import{D as t,a as o,b as d,c as l,d as c,e as m,f as D,g as n}from"./drawer-HsEh7KFO.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";import"./index-R8Gz5qPK.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-DFSIz7IJ.js";import"./index-DedkNpTL.js";import"./Combination-De6q_q0s.js";import"./index-HSGD8tvO.js";import"./i18n-provider-DUcMWCgn.js";import"./x-CGqRDkaV.js";const G={title:"Components/Drawer",component:t,parameters:{docs:{description:{component:"基础侧边抽屉，适合详情预览、历史记录和不希望打断上下文的辅助流程。"}}}},a={render:()=>r.jsxs(o,{children:[r.jsx(d,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"打开订单详情"})}),r.jsxs(t,{side:"right",children:[r.jsxs(l,{children:[r.jsx(c,{children:"订单详情"}),r.jsx(m,{children:"适合在列表上下文中查看客户信息、交付节点和生产历史。"})]}),r.jsxs("div",{className:"space-y-3 text-sm",children:[r.jsx("div",{children:"订单号：LP20260602001"}),r.jsx("div",{children:"客户：林女士"}),r.jsx("div",{children:"拍摄日期：2026/06/08"}),r.jsx("div",{children:"当前状态：待精修"})]}),r.jsxs(D,{children:[r.jsx(n,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"关闭"})}),r.jsx(n,{asChild:!0,children:r.jsx(e,{children:"进入完整详情"})})]})]})]})},i={render:()=>r.jsxs(o,{children:[r.jsx(d,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"打开底部筛选"})}),r.jsxs(t,{side:"bottom",className:"max-h-[75vh]",children:[r.jsxs(l,{children:[r.jsx(c,{children:"筛选订单"}),r.jsx(m,{children:"移动端或窄屏场景优先使用底部弹出面板承载筛选条件。"})]}),r.jsxs("div",{className:"grid gap-3 text-sm",children:[r.jsx("div",{className:"rounded-md border p-3",children:"订单状态"}),r.jsx("div",{className:"rounded-md border p-3",children:"拍摄日期"}),r.jsx("div",{className:"rounded-md border p-3",children:"销售负责人"})]}),r.jsxs(D,{children:[r.jsx(n,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"取消"})}),r.jsx(n,{asChild:!0,children:r.jsx(e,{children:"应用筛选"})})]})]})]})},s={render:()=>r.jsxs(o,{children:[r.jsx(d,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"打开抽屉"})}),r.jsxs(t,{children:[r.jsxs(l,{children:[r.jsx(c,{children:"生产历史"}),r.jsx(m,{children:"适合承载时间线、日志和上下文说明。"})]}),r.jsx(D,{children:r.jsx(n,{asChild:!0,children:r.jsx(e,{variant:"outline",children:"关闭"})})})]})]})};var h,w,p;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开订单详情</Button>
      </DrawerTrigger>
      <DrawerContent side="right">
        <DrawerHeader>
          <DrawerTitle>订单详情</DrawerTitle>
          <DrawerDescription>
            适合在列表上下文中查看客户信息、交付节点和生产历史。
          </DrawerDescription>
        </DrawerHeader>
        <div className="space-y-3 text-sm">
          <div>订单号：LP20260602001</div>
          <div>客户：林女士</div>
          <div>拍摄日期：2026/06/08</div>
          <div>当前状态：待精修</div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">关闭</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>进入完整详情</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
}`,...(p=(w=a.parameters)==null?void 0:w.docs)==null?void 0:p.source}}};var x,u,j;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开底部筛选</Button>
      </DrawerTrigger>
      <DrawerContent side="bottom" className="max-h-[75vh]">
        <DrawerHeader>
          <DrawerTitle>筛选订单</DrawerTitle>
          <DrawerDescription>移动端或窄屏场景优先使用底部弹出面板承载筛选条件。</DrawerDescription>
        </DrawerHeader>
        <div className="grid gap-3 text-sm">
          <div className="rounded-md border p-3">订单状态</div>
          <div className="rounded-md border p-3">拍摄日期</div>
          <div className="rounded-md border p-3">销售负责人</div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">取消</Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button>应用筛选</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
}`,...(j=(u=i.parameters)==null?void 0:u.docs)==null?void 0:j.source}}};var v,C,g;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">打开抽屉</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>生产历史</DrawerTitle>
          <DrawerDescription>适合承载时间线、日志和上下文说明。</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">关闭</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
}`,...(g=(C=s.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};const I=["RightSideDetail","BottomSheet","TriggerExample"];export{i as BottomSheet,a as RightSideDetail,s as TriggerExample,I as __namedExportsOrder,G as default};

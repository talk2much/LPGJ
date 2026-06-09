import{j as o}from"./jsx-runtime-Z5uAzocK.js";import{B as i}from"./button-C6Mkj0Z1.js";import{D as a,a as c,b as p,c as m,d as u,e as h,f as x,g as e}from"./dialog-CXRsiVmL.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";import"./index-R8Gz5qPK.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-DFSIz7IJ.js";import"./index-DedkNpTL.js";import"./Combination-De6q_q0s.js";import"./index-HSGD8tvO.js";import"./i18n-provider-DUcMWCgn.js";import"./x-CGqRDkaV.js";const z={title:"Components/Dialog",component:a,parameters:{docs:{description:{component:"基础模态弹窗，适合确认、审批说明和需要打断当前流程的交互。"}}}},n={render:()=>o.jsxs(c,{children:[o.jsx(p,{asChild:!0,children:o.jsx(i,{variant:"outline",children:"打开审核弹窗"})}),o.jsxs(a,{children:[o.jsxs(m,{children:[o.jsx(u,{children:"确认提交审核？"}),o.jsx(h,{children:"提交后订单将进入平台复核队列，当前销售不可继续编辑。"})]}),o.jsxs(x,{children:[o.jsx(e,{asChild:!0,children:o.jsx(i,{variant:"outline",children:"取消"})}),o.jsx(e,{asChild:!0,children:o.jsx(i,{children:"确认提交"})})]})]})]})},r={render:()=>o.jsxs(c,{children:[o.jsx(p,{asChild:!0,children:o.jsx(i,{variant:"outline",children:"打开审核弹窗"})}),o.jsxs(a,{children:[o.jsxs(m,{children:[o.jsx(u,{children:"更新订单标签"}),o.jsx(h,{children:"标签会同步影响工作台筛选与预警分组。"})]}),o.jsxs(x,{children:[o.jsx(e,{asChild:!0,children:o.jsx(i,{variant:"outline",children:"稍后处理"})}),o.jsx(e,{asChild:!0,children:o.jsx(i,{children:"立即更新"})})]})]})]})};var t,l,s;n.parameters={...n.parameters,docs:{...(t=n.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">打开审核弹窗</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>确认提交审核？</DialogTitle>
          <DialogDescription>
            提交后订单将进入平台复核队列，当前销售不可继续编辑。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">取消</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>确认提交</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(s=(l=n.parameters)==null?void 0:l.docs)==null?void 0:s.source}}};var g,d,D;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">打开审核弹窗</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>更新订单标签</DialogTitle>
          <DialogDescription>标签会同步影响工作台筛选与预警分组。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">稍后处理</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>立即更新</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(D=(d=r.parameters)==null?void 0:d.docs)==null?void 0:D.source}}};const A=["Playground","TriggerExample"];export{n as Playground,r as TriggerExample,A as __namedExportsOrder,z as default};

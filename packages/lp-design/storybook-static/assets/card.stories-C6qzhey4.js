import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{B as h}from"./button-C6Mkj0Z1.js";import{C as a,a as l,b as p,c as C,d as x,e as g}from"./card-AqTmWCiE.js";import"./index-pP6CS22B.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./utils-DclmTqRz.js";import"./createLucideIcon-B2YOiVMc.js";const F={title:"Components/Card",component:a,parameters:{docs:{description:{component:"基础信息容器，适合承载指标块、订单摘要和配置分组。"}}}},r={render:()=>e.jsxs(a,{className:"max-w-sm",children:[e.jsxs(l,{children:[e.jsx(C,{children:"今日新增订单"}),e.jsx(p,{children:"截止 18:00，含待确认与待排期订单"})]}),e.jsx(x,{children:e.jsx("div",{className:"text-3xl font-semibold",children:"128"})}),e.jsxs(g,{className:"justify-between text-sm text-muted-foreground",children:[e.jsx("span",{children:"较昨日 +12%"}),e.jsx(h,{size:"sm",variant:"outline",children:"查看详情"})]})]})},t={render:()=>e.jsx("div",{className:"grid gap-4 md:grid-cols-3",children:[["待初修","56","2 小时内需处理 18 单"],["待精修","21","大师精修排队中 6 单"],["退款预警","3","全部需要今天复核"]].map(([s,u,j])=>e.jsxs(a,{children:[e.jsxs(l,{children:[e.jsx(p,{children:s}),e.jsx(C,{children:u})]}),e.jsx(x,{className:"pt-0 text-sm text-muted-foreground",children:j})]},s))})};var d,n,o;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>今日新增订单</CardTitle>
        <CardDescription>截止 18:00，含待确认与待排期订单</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold">128</div>
      </CardContent>
      <CardFooter className="justify-between text-sm text-muted-foreground">
        <span>较昨日 +12%</span>
        <Button size="sm" variant="outline">
          查看详情
        </Button>
      </CardFooter>
    </Card>
}`,...(o=(n=r.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};var i,m,c;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div className="grid gap-4 md:grid-cols-3">
      {[['待初修', '56', '2 小时内需处理 18 单'], ['待精修', '21', '大师精修排队中 6 单'], ['退款预警', '3', '全部需要今天复核']].map(([title, value, description]) => <Card key={title}>
          <CardHeader>
            <CardDescription>{title}</CardDescription>
            <CardTitle>{value}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 text-sm text-muted-foreground">{description}</CardContent>
        </Card>)}
    </div>
}`,...(c=(m=t.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};const z=["Playground","MetricGrid"];export{t as MetricGrid,r as Playground,z as __namedExportsOrder,F as default};

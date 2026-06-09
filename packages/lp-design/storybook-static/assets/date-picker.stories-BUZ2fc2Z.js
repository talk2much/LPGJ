import{j as e}from"./jsx-runtime-Z5uAzocK.js";import{r as h}from"./index-pP6CS22B.js";import{D as o}from"./date-picker-9GKLO34f.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./i18n-provider-DUcMWCgn.js";import"./utils-DclmTqRz.js";import"./button-C6Mkj0Z1.js";import"./index-cAPKYzjE.js";import"./index-x8NkB57A.js";import"./index-DQHfBcw3.js";import"./createLucideIcon-B2YOiVMc.js";import"./form-control-DffThJWw.js";import"./popover-DNzUC5pM.js";import"./index-DORUpwNd.js";import"./index-Bvak3XBe.js";import"./index-DedkNpTL.js";import"./index-DFSIz7IJ.js";import"./Combination-De6q_q0s.js";import"./index-DEGk-sHx.js";import"./index-1WpwHrN4.js";import"./index-HSGD8tvO.js";import"./x-CGqRDkaV.js";const F={title:"Components/DatePicker",component:o,parameters:{docs:{description:{component:"基础日期选择控件，支持单日和区间两种模式。"}}}},r={render:()=>{const[s,i]=h.useState(new Date("2026-06-02"));return e.jsx("div",{className:"w-72",children:e.jsx(o,{placeholder:"选择拍摄日期",value:s,onChange:i})})}},a={render:()=>{const[s,i]=h.useState({from:new Date("2026-06-01"),to:new Date("2026-06-07")});return e.jsx("div",{className:"w-80",children:e.jsx(o,{mode:"range",placeholder:"选择经营时间范围",value:s,onChange:i})})}},t={render:()=>e.jsx("div",{className:"w-72",children:e.jsx(o,{placeholder:"选择可预约日期",disabledDates:[{dayOfWeek:[0]},{before:new Date("2026-06-03")}]})})};var n,c,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Date | undefined>(new Date('2026-06-02'));
    return <div className="w-72">
        <DatePicker placeholder="选择拍摄日期" value={value} onChange={setValue} />
      </div>;
  }
}`,...(m=(c=r.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};var d,p,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<DateRange | undefined>({
      from: new Date('2026-06-01'),
      to: new Date('2026-06-07')
    });
    return <div className="w-80">
        <DatePicker mode="range" placeholder="选择经营时间范围" value={value} onChange={setValue} />
      </div>;
  }
}`,...(l=(p=a.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var u,D,v;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div className="w-72">
      <DatePicker placeholder="选择可预约日期" disabledDates={[{
      dayOfWeek: [0]
    }, {
      before: new Date('2026-06-03')
    }]} />
    </div>
}`,...(v=(D=t.parameters)==null?void 0:D.docs)==null?void 0:v.source}}};const G=["SingleDate","DateRangePicker","WithDisabledDates"];export{a as DateRangePicker,r as SingleDate,t as WithDisabledDates,G as __namedExportsOrder,F as default};

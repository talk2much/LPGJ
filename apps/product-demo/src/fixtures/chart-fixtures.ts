import type { EChartsChartProps } from '@lpgj/lp-design'

type DemoChartOption = EChartsChartProps['option']

const merchantOverviewTrendOption: DemoChartOption = {
  aria: { enabled: true },
  color: ['#137FEC'],
  grid: { bottom: 32, left: 44, right: 16, top: 24 },
  series: [
    {
      barMaxWidth: 28,
      data: [42860, 51200, 48600, 57300, 54800, 63200, 70800],
      name: '成交金额',
      type: 'bar',
    },
  ],
  tooltip: { trigger: 'axis' },
  xAxis: {
    data: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
    type: 'category',
  },
  yAxis: {
    axisLabel: { formatter: '¥{value}' },
    type: 'value',
  },
}

const merchantAddOnFunnelOption: DemoChartOption = {
  aria: { enabled: true },
  color: ['#137FEC', '#16A7A0', '#C99238'],
  legend: { bottom: 0 },
  series: [
    {
      data: [
        { name: '相册访问', value: 1286 },
        { name: '加购转化', value: 398 },
        { name: '二销成交', value: 86 },
      ],
      label: { formatter: '{b} {c}' },
      name: '二销转化',
      type: 'funnel',
    },
  ],
  tooltip: { trigger: 'item' },
}

const merchantRoiRevenueTrendOption: DemoChartOption = {
  aria: { enabled: true },
  color: ['#137FEC', '#16A7A0'],
  grid: { bottom: 36, left: 52, right: 52, top: 28 },
  legend: { bottom: 0 },
  series: [
    {
      data: [4210, 4860, 5120, 6030, 7280, 8060, 8640],
      name: '二销收入',
      smooth: true,
      type: 'line',
      yAxisIndex: 0,
    },
    {
      data: [1.7, 1.9, 2.1, 2.3, 2.5, 2.7, 2.8],
      name: 'ROI',
      smooth: true,
      type: 'line',
      yAxisIndex: 1,
    },
  ],
  tooltip: { trigger: 'axis' },
  xAxis: {
    data: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
    type: 'category',
  },
  yAxis: [
    {
      axisLabel: { formatter: '¥{value}' },
      name: '二销收入',
      type: 'value',
    },
    {
      axisLabel: { formatter: '{value}x' },
      name: 'ROI',
      type: 'value',
    },
  ],
}

const platformOperationsTrendOption: DemoChartOption = {
  aria: { enabled: true },
  color: ['#1E3A8A', '#0F766E', '#C2410C'],
  grid: { bottom: 36, left: 56, right: 48, top: 28 },
  legend: { bottom: 0 },
  series: [
    {
      data: [198, 216, 235, 246, 268, 281, 284.6],
      name: 'GMV',
      smooth: true,
      type: 'line',
      yAxisIndex: 0,
    },
    {
      data: [108, 112, 118, 121, 123, 125, 126],
      name: '活跃商户',
      type: 'bar',
      yAxisIndex: 1,
    },
    {
      data: [11, 14, 13, 16, 15, 17, 18],
      name: '积压任务',
      type: 'bar',
      yAxisIndex: 1,
    },
  ],
  tooltip: { trigger: 'axis' },
  xAxis: {
    data: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
    type: 'category',
  },
  yAxis: [
    {
      axisLabel: { formatter: '{value} 万' },
      name: 'GMV',
      type: 'value',
    },
    {
      name: '数量',
      type: 'value',
    },
  ],
}

export {
  merchantAddOnFunnelOption,
  merchantOverviewTrendOption,
  merchantRoiRevenueTrendOption,
  platformOperationsTrendOption,
}

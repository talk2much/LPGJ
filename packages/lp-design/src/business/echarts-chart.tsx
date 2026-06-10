import * as React from 'react'

import { BarChart, FunnelChart, LineChart } from 'echarts/charts'
import {
  AriaComponent,
  DatasetComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components'
import { init, use, type EChartsCoreOption, type EChartsType } from 'echarts/core'
import { CanvasRenderer, SVGRenderer } from 'echarts/renderers'

import { cn } from '../lib/utils'

use([
  AriaComponent,
  BarChart,
  CanvasRenderer,
  DatasetComponent,
  FunnelChart,
  GridComponent,
  LegendComponent,
  LineChart,
  SVGRenderer,
  TooltipComponent,
])

type EChartsRenderer = 'svg' | 'canvas'

type EChartsChartProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'onError'> & {
  /** ECharts option，由页面或 adapter 生成。 */
  option: EChartsCoreOption
  /** 图表渲染器，默认使用 SVG。 */
  renderer?: EChartsRenderer
  /** 图表稳定高度，避免加载后布局跳动。 */
  height?: number | string
  /** 图表可访问名称。 */
  label: string
  /** 图表可访问说明。 */
  description?: string
  /** 图表实例完成初始化后的回调。 */
  onChartReady?: (chart: EChartsType) => void
  /** 图表点位点击事件。 */
  onPointClick?: (params: unknown) => void
  /** 图例变更事件。 */
  onLegendChange?: (params: unknown) => void
  /** 图表初始化或更新失败回调。 */
  onError?: (error: unknown) => void
}

function resolveHeight(height: number | string) {
  return typeof height === 'number' ? `${height}px` : height
}

function applyAccessibleAttributes(
  element: HTMLDivElement | null,
  label: string,
  description?: string,
) {
  if (!element) return
  element.setAttribute('role', 'img')
  element.setAttribute('aria-label', label)
  if (description) {
    element.setAttribute('aria-description', description)
  } else {
    element.removeAttribute('aria-description')
  }
}

/** Web/Admin/Electron 使用的 ECharts 按需封装组件。 */
function EChartsChart({
  className,
  description,
  height = 260,
  label,
  onChartReady,
  onError,
  onLegendChange,
  onPointClick,
  option,
  renderer = 'svg',
  style,
  ...props
}: EChartsChartProps) {
  const chartRef = React.useRef<EChartsType | null>(null)
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!containerRef.current) return undefined

    try {
      chartRef.current = init(containerRef.current, undefined, { renderer })
      onChartReady?.(chartRef.current)
    } catch (error) {
      onError?.(error)
    }

    const handleResize = () => chartRef.current?.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chartRef.current?.dispose()
      chartRef.current = null
    }
  }, [onChartReady, onError, renderer])

  React.useEffect(() => {
    try {
      chartRef.current?.setOption(option, true)
      applyAccessibleAttributes(containerRef.current, label, description)
    } catch (error) {
      onError?.(error)
    }
  }, [description, label, onError, option])

  React.useEffect(() => {
    const chart = chartRef.current
    if (!chart) return undefined

    if (onPointClick) chart.on('click', onPointClick)
    if (onLegendChange) chart.on('legendselectchanged', onLegendChange)

    return () => {
      if (onPointClick) chart.off('click', onPointClick)
      if (onLegendChange) chart.off('legendselectchanged', onLegendChange)
    }
  }, [onLegendChange, onPointClick])

  return (
    <div
      aria-description={description}
      aria-label={label}
      className={cn('w-full', className)}
      ref={containerRef}
      role="img"
      style={{ height: resolveHeight(height), ...style }}
      {...props}
    />
  )
}

export { EChartsChart }
export type { EChartsChartProps, EChartsRenderer }

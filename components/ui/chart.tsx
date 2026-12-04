'use client'

import * as React from 'react'
import * as Recharts from 'recharts'
import { cn } from '@/lib/utils'

export type ChartConfig = Record<string, { label?: React.ReactNode; color?: string }>

type ChartContainerProps = React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<typeof Recharts.ResponsiveContainer>['children']
}

export function ChartContainer({ className, config, children, style, ...props }: ChartContainerProps) {
  const chartId = `chart-${React.useId().replace(/:/g, '')}`
  const chartColors = Object.fromEntries(
    Object.entries(config)
      .filter(([, item]) => item.color)
      .map(([key, item]) => [`--color-${key}`, item.color]),
  ) as React.CSSProperties

  return (
    <div
      data-slot="chart"
      data-chart={chartId}
      className={cn('flex w-full justify-center text-xs', className)}
      style={{ ...chartColors, ...style }}
      {...props}
    >
      <Recharts.ResponsiveContainer width="100%" height="100%">
        {children}
      </Recharts.ResponsiveContainer>
    </div>
  )
}

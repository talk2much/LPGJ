import { useState } from 'react'
import type { DateRange } from 'react-day-picker'

import type { Meta, StoryObj } from '@storybook/react'

import { DatePicker } from './date-picker'

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    docs: {
      description: {
        component: '基础日期选择控件，支持单日和区间两种模式。',
      },
    },
  },
} satisfies Meta<typeof DatePicker>

export default meta

type Story = StoryObj<typeof meta>

export const SingleDate: Story = {
  render: () => {
    const [value, setValue] = useState<Date | undefined>(new Date('2026-06-02'))

    return (
      <div className="w-72">
        <DatePicker placeholder="选择拍摄日期" value={value} onChange={setValue} />
      </div>
    )
  },
}

export const DateRangePicker: Story = {
  render: () => {
    const [value, setValue] = useState<DateRange | undefined>({
      from: new Date('2026-06-01'),
      to: new Date('2026-06-07'),
    })

    return (
      <div className="w-80">
        <DatePicker mode="range" placeholder="选择经营时间范围" value={value} onChange={setValue} />
      </div>
    )
  },
}

export const WithDisabledDates: Story = {
  render: () => (
    <div className="w-72">
      <DatePicker
        placeholder="选择可预约日期"
        disabledDates={[{ dayOfWeek: [0] }, { before: new Date('2026-06-03') }]}
      />
    </div>
  ),
}

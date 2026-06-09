import type { Meta, StoryObj } from '@storybook/react'

import { UploadDropzone } from './upload-dropzone'

const meta = {
  title: 'Business/UploadDropzone',
  component: UploadDropzone,
  parameters: {
    docs: {
      description: {
        component: '底片批量上传入口和上传队列展示组件，不访问真实文件系统，不执行上传。',
      },
    },
  },
  args: {
    items: [
      { id: '1', name: 'DSC_0001.RAW', progress: 100, statusLabel: '上传完成' },
      { id: '2', name: 'DSC_0002.RAW', progress: 64, statusLabel: '上传中' },
      { id: '3', error: '文件超过大小限制', name: 'DSC_0003.RAW', statusLabel: '上传失败' },
    ],
    onBrowse: () => undefined,
    onRemoveItem: () => undefined,
    onRetryItem: () => undefined,
  },
} satisfies Meta<typeof UploadDropzone>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Dragging: Story = {
  args: {
    dragging: true,
  },
}

export const Uploading: Story = {
  args: {
    uploading: true,
  },
}

export const Disabled: Story = {
  args: {
    disabledReason: '订单尚未完成排期，暂不能上传底片。',
    items: [],
  },
}

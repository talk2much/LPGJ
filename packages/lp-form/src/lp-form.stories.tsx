import * as React from 'react'

import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@lpgj/lp-design'
import type { Meta, StoryObj } from '@storybook/react'
import { z } from 'zod'

import {
  type FieldErrorMap,
  FormErrorSummary,
  mapServerErrorsToFields,
  normalizeFormError,
  useLpForm,
} from './index'

const auditSchema = z.object({
  amount: z.number().min(1, '提现金额必须大于 0'),
  approved: z.boolean(),
  decision: z.enum(['approve', 'reject'], {
    required_error: '请选择审核结论',
  }),
  reason: z.string().min(1, '请填写审核说明'),
  reviewDate: z.date({
    required_error: '请选择复核日期',
  }),
})

type AuditFormValue = z.infer<typeof auditSchema>
type SubmitMode = 'success' | 'field-error' | 'form-error'

const defaultValues = {
  amount: 0,
  approved: false,
  decision: 'reject',
  reason: '',
  reviewDate: undefined as unknown as Date,
} satisfies AuditFormValue

const completedValues = {
  amount: 1280,
  approved: true,
  decision: 'reject',
  reason: '材料缺少收款凭证，需商家补充后重新提交。',
  reviewDate: new Date('2026-06-09'),
} satisfies AuditFormValue

function wait(ms = 650) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

function formatSubmittedValue(value: AuditFormValue) {
  return JSON.stringify(
    {
      ...value,
      reviewDate: value.reviewDate.toISOString().slice(0, 10),
    },
    null,
    2,
  )
}

function firstFieldError(fieldErrors: FieldErrorMap, field: keyof AuditFormValue) {
  return fieldErrors[field]?.[0]
}

function ServerFieldError({ children }: { children?: React.ReactNode }) {
  if (!children) return null

  return (
    <p className="text-sm text-destructive" role="alert">
      {children}
    </p>
  )
}

function AuditReviewForm({
  initialValues = defaultValues,
  submitMode = 'success',
}: {
  initialValues?: AuditFormValue
  submitMode?: SubmitMode
}) {
  const [serverFieldErrors, setServerFieldErrors] = React.useState<FieldErrorMap>({})
  const [formError, setFormError] = React.useState<unknown>()
  const [submittedValue, setSubmittedValue] = React.useState<string>()

  const form = useLpForm({
    defaultValues: initialValues,
    validators: {
      onChange: auditSchema,
    },
    onSubmit: async ({ value }) => {
      setServerFieldErrors({})
      setFormError(undefined)
      setSubmittedValue(undefined)
      await wait()

      if (submitMode === 'field-error') {
        setServerFieldErrors(
          mapServerErrorsToFields([
            { field: 'reason', message: '审核说明不能少于 5 个字' },
            { field: 'amount', message: '提现金额超过当前可提现余额' },
          ]),
        )
        return
      }

      if (submitMode === 'form-error') {
        setFormError(normalizeFormError({ message: '审核对象状态已变化，请刷新后重试。' }))
        return
      }

      setSubmittedValue(formatSubmittedValue(value))
    },
  })

  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle>审核处理表单</CardTitle>
          <Badge>TanStack Form + Zod</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            event.stopPropagation()
            form.handleSubmit()
          }}
        >
          <FormErrorSummary error={formError} />
          <form.AppField
            name="reason"
            children={(field) => (
              <div className="grid gap-2">
                <field.TextareaField
                  description="提交失败后应保留输入；服务端字段错误由业务 feature 显式映射。"
                  label="审核说明"
                  required
                />
                <ServerFieldError>{firstFieldError(serverFieldErrors, 'reason')}</ServerFieldError>
              </div>
            )}
          />
          <form.AppField
            name="amount"
            children={(field) => (
              <div className="grid gap-2">
                <field.NumberField
                  description="公共表单包只展示单位，不处理资金规则。"
                  label="提现金额"
                  min={0}
                  required
                  unit="元"
                />
                <ServerFieldError>{firstFieldError(serverFieldErrors, 'amount')}</ServerFieldError>
              </div>
            )}
          />
          <form.AppField
            name="decision"
            children={(field) => (
              <field.SelectField
                label="审核结论"
                options={[
                  { label: '通过', value: 'approve' },
                  { label: '拒绝', value: 'reject' },
                ]}
                placeholder="请选择审核结论"
                required
              />
            )}
          />
          <form.AppField
            name="approved"
            children={(field) => (
              <field.CheckboxField
                description="非原生输入也直接读写 TanStack field state。"
                label="已复核申请材料"
              />
            )}
          />
          <form.AppField
            name="reviewDate"
            children={(field) => <field.DateField label="复核日期" required />}
          />
          <div className="flex flex-wrap gap-2">
            <form.AppForm>
              <form.SubmitButton>提交审核结果</form.SubmitButton>
            </form.AppForm>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                form.reset()
                setServerFieldErrors({})
                setFormError(undefined)
                setSubmittedValue(undefined)
              }}
            >
              重置
            </Button>
          </div>
        </form>
        {submittedValue ? (
          <pre className="mt-5 overflow-auto rounded-md border bg-muted p-3 text-sm text-muted-foreground">
            {submittedValue}
          </pre>
        ) : null}
      </CardContent>
    </Card>
  )
}

const meta = {
  title: 'Forms/TanStack Form',
  component: AuditReviewForm,
  parameters: {
    docs: {
      description: {
        component:
          '`@lpgj/lp-form` 是 Web/Admin/Electron 的项目级表单基建。业务表单用 Zod 描述页面 schema，并从 contracts 的 body/query 类型和枚举派生或显式对齐；公共表单包不请求 API、不内置权限、订单状态机、资金规则或业务枚举。',
      },
    },
  },
  args: {
    initialValues: completedValues,
    submitMode: 'success',
  },
  argTypes: {
    initialValues: {
      control: false,
      description: '表单默认值。真实业务中从详情接口、草稿或 feature 默认值传入。',
    },
    submitMode: {
      control: 'select',
      description: '模拟提交结果，用于查看成功、服务端字段错误和表单级错误。',
      options: ['success', 'field-error', 'form-error'],
    },
  },
} satisfies Meta<typeof AuditReviewForm>

export default meta

type Story = StoryObj<typeof meta>

export const CompleteUsage: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '完整用法：`useLpForm` 接 Zod schema，`AppField` 渲染项目字段组件，`SubmitButton` 由 `canSubmit`、`isSubmitting`、`isPristine` 控制禁用和 loading；服务端错误由 feature mapper 显式映射后进入字段级或表单级展示。',
      },
    },
  },
}

export const EmptyWithClientValidation: Story = {
  args: {
    initialValues: defaultValues,
    submitMode: 'success',
  },
  parameters: {
    docs: {
      description: {
        story: '空表单路径：点击字段输入后提交，可查看 Zod 必填、范围和日期校验。',
      },
    },
  },
}

export const ServerFieldErrors: Story = {
  args: {
    initialValues: completedValues,
    submitMode: 'field-error',
  },
  parameters: {
    docs: {
      description: {
        story:
          '`mapServerErrorsToFields` 只做字段路径和消息归一化；后端错误结构未统一前，业务 feature 负责把接口响应显式映射进来。',
      },
    },
  },
}

export const FormLevelError: Story = {
  args: {
    initialValues: completedValues,
    submitMode: 'form-error',
  },
  parameters: {
    docs: {
      description: {
        story:
          '`normalizeFormError` 用于未知错误或不能归属字段的服务端错误，统一进入 `FormErrorSummary`。',
      },
    },
  },
}

# 04 Data And States: 商家工作台

## KPI Metrics

Use realistic but non-fake-round values.

- 今日订单数: `18`
- 待处理任务: `7`
- 账户余额: `¥128,640`
- 累计营收: `¥1,426,800`
- 二销收入: `¥42,360`
- 加购转化率: `37.8%`
- 客单价提升比: `1.34x`
- 二销 ROI: `2.7`
- 相册访问人数: `286`
- 收藏次数: `1,248`
- 生产完成率: `84.2%`

## Order Fields

- 订单号
- 客户姓名
- 手机号后四位
- 套餐名称
- 底片数量
- 标准精修数量
- 大师精修数量
- 订单状态
- 支付金额
- 下单时间
- 责任人

## Album Fields

- 相册 ID
- 相册名称
- 关联订单
- 客户
- 照片总数
- 可售照片数
- 相册状态
- 有效期
- 访问人数
- 加购金额
- 转化率
- 相册 ROI

## Production States

Standard pipeline:

- 待处理
- AI 处理中
- 已生成
- 异常

Master pipeline:

- 待分派
- 大师接单中
- 修图中
- 已上传
- 待返修
- 已完成
- 异常

## Album States

- Created
- Uploading
- Processing
- Ready
- Selling
- Expired
- Archived

## After-sales States

- 已提交
- 平台处理中
- 专家返修中
- 已结单

## Loading States

- KPI card skeletons match final card dimensions.
- Table rows load with skeleton bars.
- Photo grid loads with gray image placeholders and fixed aspect ratio.
- Uploading photos show per-photo progress, not a global spinner only.

## Empty States

- No orders: show “暂无订单，完成套餐上架后订单会出现在这里” with action “查看售卖管理”。
- No photos uploaded: show “还没有上传底片” with action “上传底片”。
- No campaigns: show “尚未配置营销活动” with action “创建营销活动”。
- No analytics: show “相册开始售卖后将生成转化数据” with action “查看相册”。

## Error States

- Upload failed: show failed photo count, retry action, and failure reason.
- Quota incomplete: disabled launch button with tooltip explaining missing count.
- Save strategy failed: inline error near the save bar with retry.
- Withdrawal unavailable: show frozen amount and reason.

## Status Labels

Use compact labels:

- Blue: 处理中
- Green: 已完成
- Amber: 待处理
- Red: 异常
- Gray: 已归档

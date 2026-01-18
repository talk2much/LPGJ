# 二销功能 AI 编码提示词

本文档提供面向 Google AI Studio、Google Stitch 等 AI 编码工具的详细提示词，用于在各端实现二销相关功能。

---

## 使用说明

本文档按照应用端划分章节，每个端包含完整的功能实现提示词。将对应端的提示词复制给 AI 编码工具，即可让 AI 帮助实现二销功能。

**支持的端**：
- 用户小程序（C 端）
- 商家小程序（B 端）
- 商家管理后台（Web）
- 平台管理后台（Web）

---

## 一、用户小程序（User Miniapp）

### 技术栈
- 框架：Taro (React)
- UI 组件：@antmjs/vantui
- 状态管理：Jotai
- 平台：微信小程序

### 提示词

```
任务：在用户小程序中实现二销功能模块

## 背景
我们的旅拍管家小程序需要增加二销（二次销售）功能，帮助用户在选片时发现更多优质照片并促进加购。二销功能包括智能推荐、阶梯定价展示、触发提示等。

## 核心功能需求

### 1. 智能推荐卡片组件

**组件路径**：`src/components/selection/SmartRecommendation.tsx`

**功能描述**：
- 基于用户浏览行为（浏览时长 > 3 秒、收藏、多次浏览）智能推荐照片
- 支持三种展示位置：顶部轮播、瀑布流插入、底部悬浮
- 提供推荐理由文案（如"这些照片您看了好几遍"）
- 支持横向滚动查看推荐照片
- 提供"一键加购"和"关闭"操作

**UI 设计**：
```tsx
┌───────────────────────────────────────┐
│  🌟 为您精选                           │
├───────────────────────────────────────┤
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐     │
│  │     │ │     │ │     │ │     │ →   │
│  │ 图1 │ │ 图2 │ │ 图3 │ │ 图4 │     │
│  └─────┘ └─────┘ └─────┘ └─────┘     │
│  这些照片您看了好几遍                   │
│                                       │
│  [查看全部]  [一键加购 ¥240]    [关闭] │
└───────────────────────────────────────┘
```

**交互要求**：
- 入场动效：从上至下滑入（300ms，ease-out）
- 照片横向滚动：支持手势滑动
- 关闭动效：向上滑出消失（200ms，ease-in）
- 点击"一键加购"：将所有推荐照片加入已选池

**数据结构**：
```typescript
interface RecommendationPhoto {
  photoId: string;
  photoUrl: string;
  score: number; // 推荐评分
}

interface RecommendationCardProps {
  photos: RecommendationPhoto[];
  reason: '浏览时长' | '收藏' | '质量评分' | '场景' | '修图效果';
  position: 'top' | 'middle' | 'bottom';
  onAddAll: (photoIds: string[]) => void;
  onClose: () => void;
}
```

### 2. 阶梯定价展示组件

**组件路径**：`src/components/selection/PriceTierDisplay.tsx`

**功能描述**：
- 实时计算并显示当前加购张数和单价
- 可视化展示阶梯进度条
- 突出显示下一阶梯提示
- 展示已节省金额
- 支持展开/收起价格明细

**价格阶梯配置**：
```typescript
const PRICE_TIERS = [
  { min: 1, max: 5, price: 60, discount: 1 },
  { min: 6, max: 10, price: 48, discount: 0.8 },
  { min: 11, max: Infinity, price: 40, discount: 0.67 }
];
```

**UI 设计**：
```tsx
┌───────────────────────────────────────┐
│  已加购 8 张 | 当前单价 ¥48/张         │
│  ━━━━━━━━━━●━━━━━━━━━━               │
│  1-5张 ¥60  6-10张 ¥48  11+张 ¥40    │
│                                       │
│  再加 2 张，单价降至 ¥40/张！         │
│                                       │
│  当前小计：¥384  已节省：¥96          │
│  [明细 ∨]            [确认选片]       │
└───────────────────────────────────────┘
```

**交互要求**：
- 选择/取消照片时，价格数字跳动动效（bounce）
- 进入下一阶梯时：
  - 进度条滑动动效（200ms）
  - 震动反馈（Taro.vibrateShort，type: 'heavy'）
  - 显示祝贺 Toast："恭喜！单价已降至 ¥XX"
- 点击"明细"：展开详细价格计算面板

**数据结构**：
```typescript
interface PriceTierDisplayProps {
  selectedCount: number; // 已选张数
  packageIncluded: number; // 套餐包含张数
  onConfirm: () => void;
}
```

### 3. 二销触发提示组件

#### 3.1 超额选片提示 Modal

**组件路径**：`src/components/selection/LimitReachedModal.tsx`

**触发条件**：用户选择的照片数量 === 套餐包含张数

**UI 设计**：
```tsx
<Modal
  visible={showLimitModal}
  closeable
  onClose={() => setShowLimitModal(false)}
>
  <View className="limit-modal">
    <Text className="title">✨ 您已选满套餐包含的 {packageLimit} 张精修</Text>
    <Text className="subtitle">想要更多美照？继续选择即可加购：</Text>
    <View className="price-list">
      <Text>• 1-5 张：¥60/张</Text>
      <Text>• 6-10 张：¥48/张（省 ¥60）</Text>
      <Text>• 11 张以上：¥40/张（省 ¥200+）</Text>
    </View>
    <View className="actions">
      <Button onClick={handleContinue}>继续选择</Button>
      <Button onClick={handleViewSelected}>先看看已选的</Button>
    </View>
  </View>
</Modal>
```

#### 3.2 收藏转化提醒

**组件路径**：`src/components/selection/FavoriteConversionCard.tsx`

**触发条件**：用户点击"确认选片"前，检测到有收藏但未加购的照片

**UI 设计**：
- 底部弹出卡片（Popup from bottom）
- 展示收藏照片的缩略图（横向滚动）
- 提供"全部加购"和"选择性加购"按钮

#### 3.3 最后一刻促销 Toast

**组件路径**：`src/components/selection/LastMomentPromo.tsx`

**触发条件**：用户在支付页面停留 > 5 秒

**UI 设计**：
- 顶部下拉 Toast
- 限时倒计时（HH:MM:SS）
- 醒目颜色（橙色或红色）
- 10 秒后自动收起

#### 3.4 大师精修推荐卡片

**组件路径**：`src/components/selection/MasterRetouchRecommendation.tsx`

**触发条件**：用户在原片层停留 > 10 秒，或多次查看同一原片

**功能描述**：
- 展示值得大师精修的原片（3 张）
- 提供案例库查看功能
- 突出"修到满意为止"服务承诺
- 提供原片选择和定制提交功能

### 4. 用户行为埋点

**埋点工具**：使用项目现有的埋点 SDK

**埋点事件清单**：
```typescript
// 埋点事件
enum TrackingEvent {
  SELECTION_LIMIT_REACHED = 'selection_limit_reached',
  RECOMMENDATION_SHOWN = 'smart_recommendation_shown',
  RECOMMENDATION_CLICKED = 'recommendation_clicked',
  PRICE_TIER_UPGRADED = 'price_tier_upgraded',
  FAVORITE_REMINDER_SHOWN = 'favorite_conversion_reminder',
  LAST_PROMO_SHOWN = 'last_moment_promo_shown',
  MASTER_REC_SHOWN = 'master_retouch_recommended',
  RAW_PHOTO_DEEP_VIEW = 'raw_photo_deep_view',
  ADD_PURCHASE_COMPLETED = 'add_purchase_completed'
}

// 埋点函数示例
const trackEvent = (event: TrackingEvent, params: Record<string, any>) => {
  // 调用埋点 SDK
  analytics.track(event, {
    user_id: userId,
    timestamp: Date.now(),
    ...params
  });
};
```

**使用示例**：
```typescript
// 推荐卡片展示时
useEffect(() => {
  if (showRecommendation) {
    trackEvent(TrackingEvent.RECOMMENDATION_SHOWN, {
      photo_ids: recommendedPhotos.map(p => p.id),
      reason: recommendationReason,
      position: 'top'
    });
  }
}, [showRecommendation]);

// 进入下一阶梯时
useEffect(() => {
  if (currentTier > previousTier) {
    trackEvent(TrackingEvent.PRICE_TIER_UPGRADED, {
      new_tier: currentTier,
      photo_count: selectedCount
    });
  }
}, [currentTier]);
```

### 5. 推荐算法逻辑

**文件路径**：`src/utils/recommendation.ts`

**推荐评分计算**：
```typescript
interface PhotoBehavior {
  photoId: string;
  viewDuration: number; // 浏览时长（秒）
  viewCount: number; // 浏览次数
  isFavorited: boolean; // 是否收藏
  isZoomed: boolean; // 是否放大查看
  qualityScore: number; // 照片质量评分（0-100）
}

const calculateRecommendationScore = (behavior: PhotoBehavior): number => {
  let score = 0;
  
  // 浏览时长权重
  if (behavior.viewDuration > 5) score += 20;
  else if (behavior.viewDuration > 3) score += 10;
  
  // 收藏权重最高
  if (behavior.isFavorited) score += 30;
  
  // 多次浏览权重
  if (behavior.viewCount > 2) score += 20;
  else if (behavior.viewCount > 1) score += 10;
  
  // 放大查看权重
  if (behavior.isZoomed) score += 15;
  
  // 照片质量权重
  score += behavior.qualityScore * 0.2;
  
  return score;
};

const getRecommendations = (
  behaviors: PhotoBehavior[],
  limit: number = 5
): RecommendationPhoto[] => {
  return behaviors
    .map(b => ({
      photoId: b.photoId,
      score: calculateRecommendationScore(b)
    }))
    .filter(r => r.score >= 30) // 阈值：30 分
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};
```

### 6. 页面集成

**目标页面**：`src/pages/album/selection/index.tsx`

**集成步骤**：
1. 导入所有二销组件
2. 在页面 state 中管理推荐数据、价格阶梯状态、触发提示状态
3. 在适当位置渲染推荐卡片（顶部、瀑布流中间、底部）
4. 在价格栏位置渲染阶梯定价组件
5. 根据触发条件显示各类提示 Modal/Toast
6. 添加用户行为监听和埋点

**代码结构示例**：
```tsx
const SelectionPage = () => {
  // State
  const [recommendations, setRecommendations] = useState<RecommendationPhoto[]>([]);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showFavoriteReminder, setShowFavoriteReminder] = useState(false);
  const [selectedCount, setSelectedCount] = useState(0);
  
  // 监听用户浏览行为
  useEffect(() => {
    // 收集浏览数据
    // 计算推荐照片
    const recs = getRecommendations(userBehaviors);
    setRecommendations(recs);
  }, [userBehaviors]);
  
  // 检测套餐上限
  useEffect(() => {
    if (selectedCount === packageLimit) {
      setShowLimitModal(true);
      trackEvent(TrackingEvent.SELECTION_LIMIT_REACHED, {
        package_type: packageType
      });
    }
  }, [selectedCount]);
  
  return (
    <View className="selection-page">
      {/* 智能推荐卡片 - 顶部 */}
      {recommendations.length > 0 && (
        <SmartRecommendation
          photos={recommendations}
          position="top"
          onAddAll={handleAddAllRecommendations}
          onClose={() => setRecommendations([])}
        />
      )}
      
      {/* 照片瀑布流 */}
      <PhotoGrid photos={photos} onPhotoSelect={handlePhotoSelect} />
      
      {/* 阶梯定价展示 - 底部固定 */}
      {selectedCount > packageLimit && (
        <PriceTierDisplay
          selectedCount={selectedCount - packageLimit}
          packageIncluded={packageLimit}
          onConfirm={handleConfirmSelection}
        />
      )}
      
      {/* 超额选片提示 */}
      <LimitReachedModal
        visible={showLimitModal}
        onClose={() => setShowLimitModal(false)}
      />
      
      {/* 收藏转化提醒 */}
      <FavoriteConversionCard
        visible={showFavoriteReminder}
        favorites={favoritedPhotos}
        onAddAll={handleAddAllFavorites}
        onClose={() => setShowFavoriteReminder(false)}
      />
    </View>
  );
};
```

## 技术要求

1. **类型安全**：使用 TypeScript，为所有组件定义 Props 接口
2. **性能优化**：
   - 使用 React.memo 优化组件渲染
   - 推荐计算使用 useMemo 缓存
   - 滚动列表使用虚拟列表（如 @antmjs/vantui 的 List 组件）
3. **样式规范**：
   - 使用 Tailwind CSS 或项目统一样式方案
   - 确保适配不同屏幕尺寸
   - 遵循小程序安全区域规范
4. **错误处理**：
   - API 调用失败时的 fallback 处理
   - 边界情况处理（如推荐为空、价格计算异常等）
5. **测试**：
   - 为核心算法（推荐评分、价格计算）编写单元测试
   - 手动测试各触发条件和交互流程

## 实现优先级

1. **P0**（必须实现）：
   - 阶梯定价展示组件
   - 超额选片提示 Modal
   - 基础埋点

2. **P1**（重要）：
   - 智能推荐卡片（基于规则的推荐算法）
   - 收藏转化提醒
   - 完整埋点

3. **P2**（可选）：
   - 大师精修推荐
   - 最后一刻促销
   - 推荐算法优化（ML 模型）

## 参考资料

- 现有选片页面：`src/pages/album/selection/index.tsx`
- 现有组件库：`src/components/`
- 埋点文档：项目内埋点 SDK 文档
- 二销策略文档：`docs/10-knowledge-base/secondary-sales/strategy/`

请按照以上需求实现用户小程序的二销功能模块。
```

---

## 二、商家小程序（Merchant Miniapp）

### 技术栈
- 框架：Taro (React)
- UI 组件：@antmjs/vantui
- 状态管理：Jotai
- 平台：微信小程序

### 提示词

```
任务：在商家小程序中实现二销配置和数据看板功能

## 背景
商家需要通过小程序配置二销策略（阶梯定价、促销活动）并查看二销数据效果。

## 核心功能需求

### 1. 二销价格策略配置页面

**页面路径**：`src/pages/merchant/pricing-config/index.tsx`

**功能描述**：
- 配置标准精修加购的阶梯定价
- 配置大师精修定价
- 配置限时促销活动
- 预览用户端展示效果

**阶梯定价配置表单**：
```tsx
interface PriceTier {
  minCount: number;
  maxCount: number;
  price: number;
}

const PricingConfigForm = () => {
  const [tiers, setTiers] = useState<PriceTier[]>([
    { minCount: 1, maxCount: 5, price: 60 },
    { minCount: 6, maxCount: 10, price: 48 },
    { minCount: 11, maxCount: 999, price: 40 }
  ]);
  
  return (
    <Form>
      <Cell.Group title="阶梯定价配置">
        {tiers.map((tier, index) => (
          <View key={index} className="tier-config">
            <Field
              label="数量区间"
              value={`${tier.minCount}-${tier.maxCount === 999 ? '以上' : tier.maxCount}`}
            />
            <Field
              label="单价"
              type="number"
              value={tier.price}
              onChange={(e) => handleTierChange(index, 'price', e.detail.value)}
            />
          </View>
        ))}
      </Cell.Group>
      
      <Button type="primary" onClick={handleSave}>保存配置</Button>
      <Button onClick={() => setShowPreview(true)}>预览效果</Button>
    </Form>
  );
};
```

**限时促销配置**：
```tsx
interface Promotion {
  id: string;
  type: 'discount' | 'reduce' | 'gift';
  name: string;
  startTime: Date;
  endTime: Date;
  discountRate?: number; // 折扣率（如 0.9 表示 9 折）
  reduceAmount?: number; // 满减金额
  scope: 'all' | 'standard' | 'master';
}

const PromotionConfigForm = () => {
  return (
    <Form>
      <Field label="活动名称" placeholder="输入活动名称" />
      <Field label="活动类型">
        <Radio.Group>
          <Radio name="discount">折扣</Radio>
          <Radio name="reduce">满减</Radio>
          <Radio name="gift">赠送</Radio>
        </Radio.Group>
      </Field>
      <DatetimePicker label="开始时间" mode="datetime" />
      <DatetimePicker label="结束时间" mode="datetime" />
      <Field label="折扣率" type="digit" placeholder="如 0.9 表示 9 折" />
      <Button type="primary" onClick={handleSavePromotion}>创建活动</Button>
    </Form>
  );
};
```

### 2. 二销数据看板页面

**页面路径**：`src/pages/merchant/sales-dashboard/index.tsx`

**核心指标卡片**：
```tsx
const SalesDashboard = () => {
  const { data } = useSalesData();
  
  return (
    <View className="dashboard">
      {/* 核心指标 */}
      <Grid columns={2} gutter={10}>
        <Grid.Item>
          <Card title="加购转化率">
            <Text className="value">{data.conversionRate}%</Text>
            <Text className="target">目标: >40%</Text>
          </Card>
        </Grid.Item>
        <Grid.Item>
          <Card title="平均加购金额">
            <Text className="value">¥{data.avgAmount}</Text>
            <Text className="target">目标: >¥500</Text>
          </Card>
        </Grid.Item>
        <Grid.Item>
          <Card title="客单价提升比">
            <Text className="value">{data.upliftRatio}x</Text>
            <Text className="target">目标: >1.25x</Text>
          </Card>
        </Grid.Item>
        <Grid.Item>
          <Card title="本月二销收入">
            <Text className="value">¥{data.monthlyRevenue}</Text>
          </Card>
        </Grid.Item>
      </Grid>
      
      {/* 转化漏斗 */}
      <Card title="二销转化漏斗">
        <FunnelChart data={data.funnel} />
      </Card>
      
      {/* 品类分布 */}
      <Card title="加购品类分布">
        <PieChart data={data.categoryDistribution} />
      </Card>
      
      {/* 推荐效果 */}
      {data.recommendationEnabled && (
        <Card title="智能推荐效果">
          <Progress label="推荐曝光率" percent={data.recommendation.exposureRate} />
          <Progress label="推荐点击率" percent={data.recommendation.clickRate} />
          <Progress label="推荐转化率" percent={data.recommendation.conversionRate} />
        </Card>
      )}
    </View>
  );
};
```

**转化漏斗图表**：
使用图表库（如 ECharts for 小程序）绘制漏斗图：
```typescript
const funnelData = [
  { name: '曝光层', value: 100 },
  { name: '兴趣层', value: 70 },
  { name: '意向层', value: 40 },
  { name: '决策层', value: 30 },
  { name: '转化层', value: 25 }
];
```

### 3. API 集成

**价格配置 API**：
```typescript
// 保存阶梯定价
const savePricingTiers = async (tiers: PriceTier[]) => {
  return await request.post('/api/merchant/pricing/tiers', { tiers });
};

// 创建促销活动
const createPromotion = async (promotion: Promotion) => {
  return await request.post('/api/merchant/promotions', promotion);
};
```

**数据查询 API**：
```typescript
// 获取二销数据
const getSalesData = async (params: {
  startDate: string;
  endDate: string;
}) => {
  return await request.get('/api/merchant/sales/analytics', { params });
};
```

## 实现优先级

1. **P0**：阶梯定价配置、核心指标看板
2. **P1**：促销活动配置、转化漏斗图表
3. **P2**：推荐效果监控、A/B 测试配置

请按照以上需求实现商家小程序的二销功能模块。
```

---

## 三、商家管理后台（Merchant Portal Web）

### 技术栈
- 框架：Next.js (React)
- UI 组件：Ant Design
- 状态管理：React Query + Zustand
- 图表：ECharts / Recharts

### 提示词

```
任务：在商家管理后台实现二销配置和数据分析功能

## 背景
商家通过 Web 后台进行更详细的二销策略配置和数据分析。相比小程序，Web 后台提供更强大的数据可视化和配置能力。

## 核心功能需求

### 1. 二销策略配置页面

**页面路径**：`/pages/merchant/sales-config/index.tsx`

**功能模块**：
- 阶梯定价可视化配置
- 促销活动日历管理
- 推荐策略配置
- 效果预览模拟器

**阶梯定价配置组件**：
```tsx
import { Form, InputNumber, Button, Table, message } from 'antd';

const PricingTierConfig = () => {
  const [form] = Form.useForm();
  const [tiers, setTiers] = useState<PriceTier[]>([]);
  
  const columns = [
    {
      title: '数量区间',
      dataIndex: 'range',
      render: (_, record) => `${record.minCount} - ${record.maxCount}`
    },
    {
      title: '单价（元）',
      dataIndex: 'price',
      render: (price) => `¥${price}`
    },
    {
      title: '折扣',
      dataIndex: 'discount',
      render: (_, record) => {
        const basePrice = tiers[0]?.price || 60;
        const discount = (record.price / basePrice * 10).toFixed(1);
        return `${discount}折`;
      }
    },
    {
      title: '操作',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" danger onClick={() => handleDelete(record)}>删除</Button>
        </>
      )
    }
  ];
  
  return (
    <div className="pricing-config">
      <Form form={form} onFinish={handleAdd}>
        <Form.Item label="数量区间" required>
          <InputNumber placeholder="最小数量" /> - 
          <InputNumber placeholder="最大数量" />
        </Form.Item>
        <Form.Item label="单价" required>
          <InputNumber prefix="¥" />
        </Form.Item>
        <Button type="primary" htmlType="submit">添加阶梯</Button>
      </Form>
      
      <Table 
        columns={columns} 
        dataSource={tiers}
        style={{ marginTop: 24 }}
      />
      
      <Button type="primary" size="large" onClick={handleSave}>
        保存配置
      </Button>
    </div>
  );
};
```

**促销活动管理**：
使用 Ant Design 的 Calendar 组件展示促销活动：
```tsx
import { Calendar, Badge, Modal } from 'antd';

const PromotionCalendar = () => {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  
  const dateCellRender = (date: Dayjs) => {
    const dayPromotions = promotions.filter(p => 
      date.isBetween(p.startTime, p.endTime, 'day', '[]')
    );
    
    return (
      <ul className="events">
        {dayPromotions.map(promo => (
          <li key={promo.id}>
            <Badge status="success" text={promo.name} />
          </li>
        ))}
      </ul>
    );
  };
  
  return (
    <>
      <Button type="primary" onClick={() => setShowCreateModal(true)}>
        创建促销活动
      </Button>
      <Calendar dateCellRender={dateCellRender} />
    </>
  );
};
```

### 2. 数据分析页面

**页面路径**：`/pages/merchant/sales-analytics/index.tsx`

**功能模块**：
- 核心指标趋势图
- 转化漏斗分析
- 用户行为热力图
- 推荐效果分析
- 数据导出功能

**核心指标趋势图**：
使用 ECharts 绘制折线图：
```tsx
import ReactECharts from 'echarts-for-react';

const SalesTrendChart = ({ data }: { data: TrendData[] }) => {
  const option = {
    title: {
      text: '二销关键指标趋势'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['加购转化率', '平均加购金额', '客单价提升比']
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.date)
    },
    yAxis: [
      {
        type: 'value',
        name: '转化率（%）',
        axisLabel: {
          formatter: '{value}%'
        }
      },
      {
        type: 'value',
        name: '金额（元）',
        axisLabel: {
          formatter: '¥{value}'
        }
      }
    ],
    series: [
      {
        name: '加购转化率',
        type: 'line',
        data: data.map(d => d.conversionRate),
        yAxisIndex: 0
      },
      {
        name: '平均加购金额',
        type: 'line',
        data: data.map(d => d.avgAmount),
        yAxisIndex: 1
      },
      {
        name: '客单价提升比',
        type: 'line',
        data: data.map(d => d.upliftRatio),
        yAxisIndex: 0
      }
    ]
  };
  
  return <ReactECharts option={option} style={{ height: 400 }} />;
};
```

**转化漏斗分析**：
```tsx
const FunnelAnalysis = ({ data }: { data: FunnelData }) => {
  const option = {
    title: {
      text: '二销转化漏斗'
    },
    series: [
      {
        type: 'funnel',
        data: [
          { value: data.exposure, name: '曝光层' },
          { value: data.interest, name: '兴趣层' },
          { value: data.intent, name: '意向层' },
          { value: data.decision, name: '决策层' },
          { value: data.conversion, name: '转化层' }
        ],
        label: {
          show: true,
          position: 'inside',
          formatter: '{b}: {c}\n转化率: {d}%'
        }
      }
    ]
  };
  
  return <ReactECharts option={option} style={{ height: 500 }} />;
};
```

**数据导出功能**：
```tsx
import { Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';

const ExportData = () => {
  const handleExport = async (format: 'excel' | 'csv') => {
    const response = await fetch(`/api/merchant/sales/export?format=${format}`);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_data_${Date.now()}.${format}`;
    a.click();
  };
  
  return (
    <div className="export-section">
      <Button icon={<DownloadOutlined />} onClick={() => handleExport('excel')}>
        导出 Excel
      </Button>
      <Button icon={<DownloadOutlined />} onClick={() => handleExport('csv')}>
        导出 CSV
      </Button>
    </div>
  );
};
```

## 实现优先级

1. **P0**：阶梯定价配置、核心指标趋势图、转化漏斗
2. **P1**：促销活动管理、数据导出
3. **P2**：推荐策略配置、A/B 测试管理、用户行为热力图

请按照以上需求实现商家管理后台的二销功能模块。
```

---

## 四、平台管理后台（Platform Portal Web）

### 技术栈
- 框架：Next.js (React)
- UI 组件：Ant Design Pro
- 状态管理：React Query + Zustand
- 图表：ECharts / AntV G2

### 提示词

```
任务：在平台管理后台实现二销全局监控和分析功能

## 背景
平台需要监控所有商家的二销效果，分析推荐算法性能，优化二销策略。

## 核心功能需求

### 1. 全局二销监控看板

**页面路径**：`/pages/platform/sales-monitor/index.tsx`

**功能模块**：
- 平台级别核心指标
- 商家二销排行榜
- 推荐算法性能监控
- 异常检测和告警

**平台核心指标**：
```tsx
import { Card, Row, Col, Statistic } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const PlatformMetrics = ({ data }: { data: PlatformMetricsData }) => {
  return (
    <Row gutter={16}>
      <Col span={6}>
        <Card>
          <Statistic
            title="平台整体加购转化率"
            value={data.avgConversionRate}
            precision={1}
            suffix="%"
            valueStyle={{ color: data.conversionTrend > 0 ? '#3f8600' : '#cf1322' }}
            prefix={data.conversionTrend > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="本月二销总收入"
            value={data.totalRevenue}
            prefix="¥"
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="活跃商家数"
            value={data.activeMerchants}
          />
        </Card>
      </Col>
      <Col span={6}>
        <Card>
          <Statistic
            title="推荐系统覆盖率"
            value={data.recommendationCoverage}
            suffix="%"
          />
        </Card>
      </Col>
    </Row>
  );
};
```

**商家排行榜**：
```tsx
import { Table, Tag } from 'antd';

const MerchantRanking = () => {
  const columns = [
    {
      title: '排名',
      dataIndex: 'rank',
      width: 80
    },
    {
      title: '商家名称',
      dataIndex: 'merchantName'
    },
    {
      title: '加购转化率',
      dataIndex: 'conversionRate',
      sorter: true,
      render: (rate) => `${rate}%`
    },
    {
      title: '平均加购金额',
      dataIndex: 'avgAmount',
      sorter: true,
      render: (amount) => `¥${amount}`
    },
    {
      title: '月二销收入',
      dataIndex: 'monthlyRevenue',
      sorter: true,
      render: (revenue) => `¥${revenue.toLocaleString()}`
    },
    {
      title: '策略配置',
      dataIndex: 'strategyEnabled',
      render: (strategies) => (
        <>
          {strategies.pricing && <Tag color="blue">阶梯定价</Tag>}
          {strategies.recommendation && <Tag color="green">智能推荐</Tag>}
          {strategies.promotion && <Tag color="orange">限时促销</Tag>}
        </>
      )
    }
  ];
  
  return (
    <Card title="商家二销排行榜（Top 100）">
      <Table columns={columns} dataSource={merchants} pagination={{ pageSize: 20 }} />
    </Card>
  );
};
```

### 2. 推荐算法监控

**推荐效果监控面板**：
```tsx
const RecommendationMonitor = () => {
  return (
    <Card title="智能推荐系统监控">
      <Row gutter={16}>
        <Col span={8}>
          <Statistic
            title="推荐曝光率"
            value={92}
            suffix="%"
            valueStyle={{ color: '#3f8600' }}
          />
          <Progress percent={92} status="success" />
        </Col>
        <Col span={8}>
          <Statistic
            title="推荐点击率"
            value={18}
            suffix="%"
          />
          <Progress percent={18} />
        </Col>
        <Col span={8}>
          <Statistic
            title="推荐转化率"
            value={25}
            suffix="%"
          />
          <Progress percent={25} />
        </Col>
      </Row>
      
      <Divider />
      
      <Row gutter={16}>
        <Col span={12}>
          <Card title="推荐位置效果对比" bordered={false}>
            <BarChart
              data={[
                { position: '顶部轮播', clickRate: 22, conversionRate: 28 },
                { position: '瀑布流中间', clickRate: 15, conversionRate: 22 },
                { position: '底部悬浮', clickRate: 12, conversionRate: 18 }
              ]}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="推荐理由效果对比" bordered={false}>
            <BarChart
              data={[
                { reason: '浏览时长', clickRate: 20, conversionRate: 26 },
                { reason: '收藏', clickRate: 28, conversionRate: 35 },
                { reason: '质量评分', clickRate: 16, conversionRate: 21 },
                { reason: '场景', clickRate: 14, conversionRate: 19 }
              ]}
            />
          </Card>
        </Col>
      </Row>
    </Card>
  );
};
```

### 3. A/B 测试管理

**A/B 测试配置和监控**：
```tsx
import { Table, Button, Tag, Modal, Form, Input, Select } from 'antd';

const ABTestManagement = () => {
  const columns = [
    {
      title: '测试名称',
      dataIndex: 'testName'
    },
    {
      title: '测试维度',
      dataIndex: 'dimension',
      render: (dim) => <Tag>{dim}</Tag>
    },
    {
      title: '变量组',
      dataIndex: 'variants',
      render: (variants) => variants.map(v => <Tag key={v}>{v}</Tag>)
    },
    {
      title: '流量分配',
      dataIndex: 'trafficSplit',
      render: (split) => `${split.join(' / ')}`
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status) => {
        const color = status === 'running' ? 'green' : status === 'completed' ? 'blue' : 'default';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: '结果',
      dataIndex: 'result',
      render: (result) => result?.winner ? <Tag color="gold">胜者: {result.winner}</Tag> : '-'
    },
    {
      title: '操作',
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => handleViewDetail(record)}>查看详情</Button>
          {record.status === 'running' && (
            <Button type="link" onClick={() => handleStop(record)}>停止测试</Button>
          )}
        </>
      )
    }
  ];
  
  return (
    <Card title="A/B 测试管理">
      <Button type="primary" onClick={() => setShowCreateModal(true)}>
        创建新测试
      </Button>
      <Table columns={columns} dataSource={abTests} style={{ marginTop: 16 }} />
    </Card>
  );
};
```

## 实现优先级

1. **P0**：全局监控看板、商家排行榜
2. **P1**：推荐算法监控、异常告警
3. **P2**：A/B 测试管理、策略优化建议

请按照以上需求实现平台管理后台的二销监控和分析功能。
```

---

## 文档更新日期

**版本**：v1.0  
**创建时间**：2026-01-18  
**维护者**：旅拍管家产品团队

---

## 使用建议

1. 将对应端的提示词复制给 AI 编码工具（Google AI Studio、Google Stitch 等）
2. 根据项目实际情况调整技术栈和组件库
3. 优先实现 P0 功能，再逐步完善 P1、P2 功能
4. 实现过程中持续测试和优化

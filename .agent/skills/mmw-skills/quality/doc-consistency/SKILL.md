---
name: doc-consistency
description: 文档一致性检查专家指南。用于确保 Needs, Capabilities, Domain Models, Flows 和 Dev Plans 之间的高度一致。
---

# 📝 文档一致性检查 (Documentation Consistency Check)

## 🎯 目标

确保项目的 "五维文档体系" 逻辑闭环，消除文档间的脱节、死链和定义冲突。

**五维一致性**:

1. **Needs vs. Capabilities**: 需求是否被能力覆盖？
2. **Capabilities vs. Domain Models**: 宣称的能力是否有实体支撑？
3. **Flows vs. Domain Models**: 业务流程是否基于真实实体和状态？
4. **Dev Plans vs. Domain Models/Flows**: 开发计划是否包含所有新实体和新流程？
5. **Hyperlinks**: 文档间的引用是否有效？

---

## 🔍 检查清单 (Checklist)

### 1. 能力与模型对齐 (Capabilities vs Models)

- [ ] **检查实体支撑**: 每个 Capability 条目（如 "支持班组排班"）是否在 `2-domain-model` 中有对应的 Entity (`SchedulingPolicy`) 或 Field？
- [ ] **检查术语统一**: Capability 中的术语（如 "计价策略"）是否与 Model 中的 Class Name (`PricingPolicy`) 一致？
- [ ] **检查枚举值**: Capability 提到的状态（"待确认"）是否在 Model 的 Enum 定义中存在？

### 2. 流程与模型对齐 (Flows vs Models)

- [ ] **检查步骤逻辑**: Flow 中的关键动作（"指派班次"）是否在 Model 中有对应的 Relationship (`ShiftAssignment`)？
- [ ] **检查配置项**: Flow 中的配置步骤（"设置分账比例"）是否在 Model 中有字段支持 (`SplitRecord`)？
- [ ] **检查状态流转**: Flow Chart 中的状态流转是否符合 Domain Model 的 State Machine？

### 3. 连接性检查 (Link Validation)

- [ ] **目录引用**: 检查是否存在指向旧目录（如 `1-domain-model`）的链接。
  - _命令_: `grep -r "1-domain-model" docs/`
- [ ] **文件引用**: 检查 `[Label](path/to/file.md)` 是否存在。

### 4. 开发计划对齐 (Dev Plans Alignment)

- [ ] **WBS 完整性**: 开发计划的任务列表 (WBS) 是否包含所有新增的 Entity 和 API？
- [ ] **术语最新化**: 开发计划是否使用了最新的领域术语（避免旧词如 `ShiftStrategy`）？
- [ ] **依赖缺失**: 是否遗漏了关键的前置配置页（如 "排班策略配置页"）？

---

## 🛠️ 常用工具与指令

### 1. 查找死链 (Legacy Path Funding)

```bash
# 查找项目中所有引用了不存在的 "1-domain-model" 的地方
find docs -name "*.md" | xargs grep "1-domain-model"
```

### 2. 批量修复链接

```bash
# 批量将 1-domain-model 替换为 2-domain-model
find docs -type f -name "*.md" -exec sed -i '' 's/1-domain-model/2-domain-model/g' {} +
```

---

## 🚀 最佳实践

1. **变更后即检查**: 每次修改 Domain Model 后，立即执行此检查流程。
2. **按序执行**: 先修 Model，再修 Flow，最后修 Dev Plan。
3. **自动化意识**: 善用 `grep` 和 `sed` 进行批量诊断和修复。

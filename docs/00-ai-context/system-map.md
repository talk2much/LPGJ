# 系统映射

## 产品形态到代码目录

| 产品形态            | 代码目录                                               | 主要职责                                                           |
| ------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| 商家小程序          | `apps/merchant-miniapp`                                | 数据看板、订单与相册进度查看、销售提醒、提现状态、轻量经营操作     |
| 商家后台 / 桌面后台 | `apps/merchant-desktop`                                | 底片管理、批量上传、相册管理、套餐配置、标准精修选片、生产工单管理 |
| 用户小程序          | `apps/user-miniapp`                                    | 选片、对比、加购、支付、下载、返修                                 |
| 平台管理后台        | `apps/admin-web`                                       | 平台运营、商家审核、专家审核、生产监控、订单与分账、运营配置       |
| 服务端              | `apps/server`                                          | API、应用服务、领域编排、基础设施集成                              |
| API 契约            | `packages/contracts`                                   | 前后端共享契约、Zod schema、ts-rest contract                       |
| 通用 UI             | `packages/lp-design`                                   | Web/桌面通用 UI 组件和样式                                         |
| 小程序通用能力      | `packages/miniapp-common`、`packages/lp-mobile-design` | 小程序通用逻辑和 UI                                                |

## 文档入口

| 主题     | 文档入口                                    |
| -------- | ------------------------------------------- |
| 产品总览 | `docs/0-product-design/product-overview.md` |
| 产品能力 | `docs/0-product-design/capabilities/`       |
| 用户旅程 | `docs/0-product-design/flows/`              |
| UI 设计  | `docs/0-product-design/user-interfaces/`    |
| 领域模型 | `docs/2-domain-model/`                      |
| 技术架构 | `docs/3-technical-architecture/`            |
| API 契约 | `packages/contracts/src/*.contract.ts`      |
| 功能包   | `docs/features/`                            |

## 使用提醒

- 当前代码可能仍含脚手架页面或未完成模块，不能只凭目录名判断生产行为。
- 实现前必须读取相关代码文件、契约和文档，确认当前真实状态。
- 涉及商家端时，先判断功能属于商家小程序还是商家后台。

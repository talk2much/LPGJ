# PC Design Tokens

PC 端设计 token 以代码为准，源文件是 `packages/ui/src/styles.css`。Figma 侧使用 shadcn 官方社区 kit 起步，并创建同名 Variables collection；设计稿只引用语义变量，不直接引用裸色值。

## Modes

- `Light` 对应 CSS `:root`
- `Dark` 对应 CSS `.dark`

## Semantic Tokens

| Figma variable           | CSS variable               | Usage                   |
| ------------------------ | -------------------------- | ----------------------- |
| `background`             | `--background`             | 页面背景                |
| `foreground`             | `--foreground`             | 默认正文文本            |
| `card`                   | `--card`                   | 卡片/面板背景           |
| `card-foreground`        | `--card-foreground`        | 卡片/面板文本           |
| `popover`                | `--popover`                | 浮层、菜单、弹窗背景    |
| `popover-foreground`     | `--popover-foreground`     | 浮层、菜单、弹窗文本    |
| `primary`                | `--primary`                | 主要按钮、强调操作      |
| `primary-foreground`     | `--primary-foreground`     | 主要按钮文本            |
| `secondary`              | `--secondary`              | 次要按钮、弱背景        |
| `secondary-foreground`   | `--secondary-foreground`   | 次要按钮文本            |
| `muted`                  | `--muted`                  | 弱化区域背景            |
| `muted-foreground`       | `--muted-foreground`       | 辅助文本                |
| `accent`                 | `--accent`                 | hover、active、选中背景 |
| `accent-foreground`      | `--accent-foreground`      | accent 区域文本         |
| `destructive`            | `--destructive`            | 危险操作                |
| `destructive-foreground` | `--destructive-foreground` | 危险操作文本            |
| `border`                 | `--border`                 | 边框                    |
| `input`                  | `--input`                  | 表单边框                |
| `ring`                   | `--ring`                   | focus ring              |
| `radius`                 | `--radius`                 | 基础圆角                |

组件 variant 命名与代码保持一致，例如 `Button/default`、`Button/secondary`、`Button/outline`、`Button/ghost`、`Button/destructive`。

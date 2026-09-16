# Knowledge Observatory UI 精修设计

## 目标

在保留当前深空观测台与 3D 知识图谱的前提下，补齐平板与移动端的可达性，提升搜索与控制交互的完整性，并让 Inspector 在长标题、窄屏和安全区环境下保持稳定可读。

## 现状判断

当前工作区已经完成 Observatory 的主要视觉重构：全屏 3D scene、ClusterRail、NodeInspector、沉浸式 brief、阅读序列 tabs、MiniMap、GSAP 进入动画、i18n 和 reduced-motion 支持。现阶段的主要摩擦点是响应式断点把左右工作区面板隐藏在 1280px 以下、搜索面板缺少完整键盘与外部点击行为、移动控制 dock 没有安全区和稳定布局、Inspector 信息层级在长标题和小屏时容易拥挤。

## 方案

### 1. 面板可达性

在平板宽度保留轻量入口，使 ClusterRail 和 NodeInspector 可以通过显式按钮打开；移动端继续使用沉浸式 brief 和底部 Inspector，避免同时铺开两个侧栏。入口复用现有 graph store 的 open/close 状态，不新增导航状态。

### 2. 搜索交互

将 CommandPalette 作为真正的 combobox/listbox：空查询显示简短提示，有查询才展示结果；支持 Escape、ArrowUp/ArrowDown、Enter；点击外部关闭；结果拥有可读的 option 语义和焦点样式。现有搜索与节点选择路径保持不变。

### 3. 移动控制 dock

使用明确的 dock 分组和安全区 padding，避免 flex-wrap 把控件挤成多行；在窄屏将次要控制收纳到可访问的紧凑分组，确保控制不遮挡 brief 和场景主体。

### 4. Inspector 可读性

对 hero 标题、摘要、tabs 和 identity strip 做窄屏尺寸约束，保持中文与长标题的自然换行；为 tabs、segmented control、slider、minimap 点位补齐 ARIA 状态和标签；统一 panel 层级与 accent 使用。

## 约束与验证

- 不修改图谱数据、节点关系或现有持久化 store 的数据模型。
- 保留现有深空色彩与 3D 场景，不引入新的 UI 组件库。
- 先补充交互测试，再实现最小改动。
- 验证 `npm run lint`、`npm run typecheck`、`npm test`、`npm run build`，并使用 Playwright 检查桌面、平板、移动视口的关键流程。

# dsh-sidebar-pin-persist

[English](README.md)

一个 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 插件：让左侧栏面板的**取消固定选择在刷新后保留**。

DSH 默认把侧栏固定状态只存在内存里：取消固定一个面板，刷新页面，所有面板又都回来了。本插件把侧栏自身的固定状态镜像到 `localStorage` 并在加载时回放，让你的布局保持上次的样子。

## 特性

- **固定/取消固定持久化** —— 侧栏行的悬停取消固定按钮和"更多"菜单都照常使用，每次选择都会被记住。
- **零 UI 替换** —— 不遮蔽、不包装、不重渲染任何官方组件。侧栏完全由原版代码渲染，上游 UI 更新完整继承。
- **安全降级** —— 如果未来 DSH 版本改变了侧栏的注入契约，插件自动站开，恢复默认行为，不会弄坏侧栏。
- **不改源码** —— 通过插件系统以标准 DSH bundle 安装，你的 DSH checkout 一个字节不动。

## 工作原理

插件不注册任何 UI。加载时它会：

1. 读取官方侧栏插槽注册项及其注入面（`entryPins` 可观察源 + `setPinned` 动作，均为公开插槽契约字段）。
2. 通过侧栏自己的 `setPinned(id, false)` 回放已保存的取消固定列表，导航行、悬停按钮、"更多"菜单全部保持一致。
3. 订阅固定列表，把每次变化镜像写入 `localStorage`（键 `dsh.sidebar-pin-persist.v1`）。

## 环境要求

- DSH `>= 0.3.0-rc.2`（通过 `engines.dsh` 声明，安装时按运行版本做兼容检查）。

## 安装

暂未发布到 npm，从本地 checkout 安装：

```bash
git clone https://github.com/blackCatYoung/dsh-sidebar-pin-persist.git
```

然后在 DSH 中：**插件 → 添加插件**，选择克隆下来的目录。也可以让你的 agent 用插件管理器安装（`install_bundle` 指向该目录）。

## 停用 / 卸载

在**插件**页关掉开关即刻恢复默认的内存行为，或直接在那里卸载。已保存的选择留在 `localStorage` 里（无副作用）；想清除就删掉 `dsh.sidebar-pin-persist.v1` 这个键。

## 已知限制

- 选择按浏览器 profile 存储（`localStorage`），不跨机器、不跨浏览器同步。
- 插件跟随侧栏的公开注入契约。若未来 DSH 版本改变该契约，持久化会静默停用，直到插件更新适配。

## 许可证

MIT

# 账号余额 / Account balance

在 DSH 左侧边栏的账号菜单正上方显示当前已登录 DeepSeek 账号的余额。插件沿用现有的账号登录与钱包查询服务，不需要填写 API 密钥，不保存凭据，也不会新增模型请求。

作者：[jacktdw0017](https://github.com/jacktdw0017)

## 安装 / Install

在 [dsh-market 插件市场](https://dshmarket.com) 上架后可直接搜索 **Account balance** 安装，或通过 GitHub 源码安装：

```sh
dsh plugin --profile <profile> add github:jacktdw0017/dsh-sidebar-account-balance
```

`<profile>` 替换为你的 DSH profile（Desktop 默认是 `desktop`）。安装后在 profile 中启用该 bundle 并刷新页面。

## 使用 / Usage

- 余额显示为**充值余额 + 赠金**的合计，多币种会分别显示；将鼠标悬停在余额行上可查看充值与赠金明细。
- 窗口可见时每 30 秒自动刷新；点击余额、打开设置、从平台页面返回或切回窗口时也会立即刷新。
- 刷新失败时保留上一次成功获取的金额，并在行内标记“未更新”；初次获取失败时显示“获取失败”，点击可重试。
- 尚未登录时显示“未登录”，点击会打开 DeepSeek 账号登录流程。仅配置 API 密钥而未登录账号时不会显示余额。
- 侧边栏折叠为窄轨时只显示钱包图标，余额放在悬停或键盘聚焦提示以及辅助技术标签中。Windows 原生标题栏布局在侧边栏收起时会隐藏整个底部区域（包括账号菜单），余额行也随之隐藏。

## 位置 / Placement

侧边栏底部、账号菜单（原设置按钮）上方。它注册在 `sidebar.footer.action` 插槽中，不替换账号菜单或账号通知。

The balance sits at the sidebar foot, directly above the account menu. It registers in the `sidebar.footer.action` slot, so the bundled account menu and account notifications stay intact.

The plugin makes its own footer-action slot anchor a vertical stack, so the bundled Cordis footer action and this balance row remain usable together.

## 限制 / Limitations

- 只适用于已登录的 DeepSeek 账号；API 密钥余额不在此插件的能力范围内。
- 余额只能通过轮询获取，最长约 30 秒的延迟（外加请求耗时）；DeepSeek 平台服务不可用时无法显示新余额。
- 仅在当前浏览器/桌面实例的界面中显示，不提供跨设备同步或余额变动通知。

## 许可证 / License

[MIT](LICENSE) © 2026 jacktdw0017

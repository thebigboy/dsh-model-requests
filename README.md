# DeepSeek Harness 模型请求

一个本地 Cordis 插件，在 DeepSeek Harness 的「轨迹」右侧添加「模型请求」页签。

![模型请求页签、输入与输出 JSON、Token 与费用，以及输入新增节点高亮](docs/images/model-requests.png)

## 平台兼容性

- **macOS**：已在 DeepSeek Harness 桌面版 `0.2.2-rc.1` 验证。
- **Windows**：已在 DeepSeek Harness 桌面版实测本地安装、启用和查看模型请求。 [Windows 实测截图](#windows-实测截图)

## 安装

打开 DeepSeek Harness，进入 **插件 → 添加插件 → 安装第三方插件**，任选一种方式：

- **从 GitHub 安装**：能访问 GitHub 时，直接将项目地址 `https://github.com/thebigboy/dsh-model-requests` 粘贴到安装框，点击 **安装**。
- **从本地目录安装**：下载 GitHub ZIP 或取得仓库副本，解压后保留在固定目录。将包含 `package.json` 的 `model-requests` 子目录的绝对路径粘贴到安装框，点击 **安装**。Windows 路径示例为 `C:\dsh-plugins\dsh-model-requests-main\model-requests`。

安装完成后点击 **立即启用**，打开已有会话，在顶部选择 **模型请求**。

### Windows 实测截图

<details>
<summary>展开查看安装、启用和使用界面</summary>

![Windows 添加插件窗口，输入本地插件目录](docs/images/windows-2.PNG)

![Windows 插件安装成功，显示立即启用按钮](docs/images/windows-3.PNG)

![Windows 模型请求页签，显示输入 JSON 树和新增节点](docs/images/windows-4.PNG)

</details>

## 使用

- 左侧列表按调用列出请求，可独立滚动和筛选。同一轮里工具执行前后的模型调用分别显示。
- 「输入 JSON」和「输出 JSON」支持节点折叠、长字符串展开、原文查看和完整复制。输入可标记相对上一步新增的节点，也可以只看新增。
- 「Token 与费用」显示缓存命中、缓存未命中和输出的 Token 数、单价与小计。
- 「计费设置」在筛选行右侧。可修改两款模型的峰谷单价、高峰时段和额外空闲日期。设置保存在当前客户端的本地存储。

输入和输出取自 Harness 会话日志。日志缺失的字段会显示为不可用。费用依据当前本地规则与日志记录的请求时间估算，仅计模型 Token。旧会话也按当前配置重算。默认单价和时段对应 [DeepSeek API 计费说明](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)，内置节假日覆盖 2026–2027 年。

## 上游

插件使用 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的 Cordis 客户端扩展点和会话事件格式。会话重放逻辑参考了上游实现，见 [第三方声明](model-requests/THIRD_PARTY_NOTICES.md)。

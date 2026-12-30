# Fledge · 知渡

[English](README.md) · 0.2.0-alpha · [MIT](LICENSE)

知渡是一套面向科研学习的中文 Codex 技能。你可以自主阅读教材、让导师带你审查论文证据，或请隔离上下文的评审员复核自己的论证。

## 从一次实验开始

下载仓库后，在浏览器打开 [缓存实验](examples/lab.html)。选两次测试，看看哪些设置发生了变化。把页面和你的判断带回对话，试试[三种用法](examples/README.md)。

## 安装

在仓库根目录打开 PowerShell。下面的命令使用本机默认目录，发现同名技能就停止。使用自定义技能目录时请调整目标路径。

```powershell
$dst = Join-Path $HOME '.codex/skills/fledge'
if (Test-Path $dst) { throw '已存在同名技能，请先比较版本' }
New-Item -ItemType Directory -Force (Split-Path $dst) | Out-Null
Copy-Item -Recurse ./skills/fledge $dst
```

新开会话并附上样例，输入 `$fledge 教材顾问，只依据这份教材解释延迟的定义。` 若宿主未识别技能，请检查技能目录下是否直接包含 SKILL.md。

## 能力边界

- 需要详细解释时可以继续自己掌握阅读节奏。切回导师后，可让 AI 先听你的实验方案，再针对具体证据给出提示。
- 独立评审依赖宿主支持新上下文和后续复核。上下文隔离仍可能保留相同的模型偏差。制作和验收教材需要文件写入及预览工具。
- 离线示例本身不发送数据。带回对话的内容由宿主处理，请自行移除敏感资料。个人笔记请放在仓库之外。
- 当前是试验版，尚无学习效果结论。运行 `node tests/check.js` 检查文件，再按[评测说明](tests/rubric.md)测试实际对话。

[设计依据](docs/design.md) · [版本变化](CHANGELOG.md) · [参与贡献](CONTRIBUTING.md)

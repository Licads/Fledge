# Fledge · 知渡

[中文说明](README.zh-CN.md) · 0.2.0-alpha · [MIT](LICENSE)

A Chinese-first Codex skill for reading papers, designing controls and checking whether a claim follows from the evidence. Request another language explicitly.

A benchmark got faster after two settings changed. Can you tell which one helped? Try the [offline experiment](examples/lab.html) and bring your reasoning to the tutor.

## Try it

Copy [skills/fledge](skills/fledge) into your agent's skills directory. From this repository on Windows, use PowerShell with the default local layout.

```powershell
$dst = Join-Path $HOME '.codex/skills/fledge'
if (Test-Path $dst) { throw 'Existing skill found. Review it before replacing.' }
New-Item -ItemType Directory -Force (Split-Path $dst) | Out-Null
Copy-Item -Recurse ./skills/fledge $dst
```

Start a new session. Attach the example file and try one of these prompts.

- `$fledge 教材顾问。Answer in English using only this page. What does latency measure here?`
- `$fledge 进入科研学习模式。Help me design a comparison. Let me propose the control first.`
- `$fledge 独立评审。Review my claim against the attached observations.`

Review requires an agent host with fresh-context delegation and follow-up. The skill must disclose when unavailable. An isolated context can still share model biases. HTML creation requires local writing and preview tools.

## Evaluate

Read the [design notes](docs/design.md), [worked prompts](examples/README.md) and [evaluation guide](tests/rubric.md). Run `node tests/check.js` for static checks. No learning gains have been established. Keep private data outside the repository. The host controls model access, storage and network permissions.

[Changes](CHANGELOG.md) · [Contribute](CONTRIBUTING.md)

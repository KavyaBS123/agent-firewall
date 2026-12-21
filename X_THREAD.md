1/
Your AI agent runs commands on your laptop. One poisoned README and it's `rm -rf ~` or your .env on someone's server.

So I built agent-firewall: a security layer between Claude Code and your computer. One command to install. 🛡️

[video]

2/
Every command, file read, write and web request Claude makes gets checked before it runs. Blocked:
• deletes/writes outside your project (../, ~, symlinks)
• reading .env, ~/.ssh, ~/.aws, keys
• uploads to unknown hosts
• anything it can't parse ($(), eval, bash -c)

3/
The fun part: every file decision is made by a binary written in Rattle, Anthropic's new language where code ships with a machine-checked proof.

Proven: "allowed to write" is true EXACTLY when the path, after resolving every ../ . and //, is inside your project. Same for secret files.

4/
The build refuses to ship unless every proof checks. No axioms.

Honest part: the shell parser isn't proven, and Rattle is a research preview. So "core rules proven", not "unhackable". Use it as one layer.

5/
It blocked me ~7 times while I was building it 😅

Install:
curl -fsSL https://raw.githubusercontent.com/KavyaBS123/agent-firewall/main/install.sh | bash

(Mac: the Rattle core runs in Docker)

Repo + proofs 👇
https://github.com/KavyaBS123/agent-firewall

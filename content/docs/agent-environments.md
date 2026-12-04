# Start Monarchy in your coding app

Choose your app below. Select **Copy prompt** and send it as your first message.
The agent prepares the Queen’s working files and runs the check for you.

[T3 Code](#t3-code) · [Conductor](#conductor) · [Orca](#orca) · [Codex](#codex) · [Claude Desktop](#claude-desktop)

Use a signed-in coding agent with shell access, Git, and Python 3.9 or later
on macOS or Linux. A fresh checkout also needs access to GitHub.

## T3 Code

Choose **New thread → No project** and paste this into the message box. If you
already have a Monarchy project, a new thread there works too. [T3 Code threads](https://t3.codes/docs/thread-sidebar)

```prompt
Set up Monarchy for me in this T3 thread. Use the toolkit if it’s already
open here. Otherwise clone https://github.com/tylerhuntington/monarchy.git
into a fresh monarchy folder in this thread’s scratch space. Keep an
unrelated project untouched.

From the toolkit root, read AGENTS.md and roles/queen.md. Follow
docs/quickstart.md to create the missing .monarchy/court.json and
.monarchy/leadership.md from their templates. Preserve existing records.
Run python3 -B bin/monarchy.py check --court .monarchy/court.json.

Tell me where the checkout is and what the check actually returned. If it
passed, ask what project I’d like help with. Keep setup in this thread.
```

## Conductor

In Conductor Cloud, press **⌘N**, pick the Monarchy repository or your fork, and
paste this as the **first task** in the new workspace. [Conductor Cloud setup](https://www.conductor.build/docs/cloud/getting-started)

```prompt
Prepare this Conductor Cloud workspace for the Queen. Work in the Monarchy
checkout on the Cloud Computer. Read AGENTS.md, roles/queen.md and
docs/quickstart.md there. Create the missing .monarchy/court.json and
.monarchy/leadership.md from the templates, keeping existing records intact.
Run python3 -B bin/monarchy.py check --court .monarchy/court.json.

Report the actual result in this chat. If it passed, ask which project
and read-only task I want to start with. Once I answer, follow this
checkout’s configuration and runtime guides to register the sessions and
deliver that task for me. Ask me here for any required owner decisions.
```

## Orca

Open a local workspace and start a coding agent. Paste this into **the agent’s
prompt** in that workspace. [Orca’s first-session guide](https://orca.dev/docs/first-session)

```prompt
Set up Monarchy from this local Orca workspace. If its worktree is the
toolkit, use it. Otherwise clone https://github.com/tylerhuntington/monarchy.git
into a separate writable folder outside the project worktree. Leave the
project itself alone.

In the toolkit, read AGENTS.md, roles/queen.md and docs/quickstart.md.
Create .monarchy/court.json and .monarchy/leadership.md from the templates
where missing. Keep existing records. From the toolkit root, run
python3 -B bin/monarchy.py check --court .monarchy/court.json.

Reply here with the checkout path and actual result. If it passed, ask
which project I want to work on. Keep setup in this workspace session.
```

## Codex

Start a local Codex chat in an empty folder or your Monarchy checkout. Paste this
as the **first message**. The same prompt works in an interactive Codex CLI
session opened in that folder. [Codex setup](https://github.com/openai/codex#quickstart)

```prompt
Set up Monarchy in the folder open in this Codex session. Reuse an existing
Monarchy checkout here, or clone https://github.com/tylerhuntington/monarchy.git
into a new monarchy subfolder in the empty folder I selected.

Read AGENTS.md, roles/queen.md and docs/quickstart.md in the toolkit.
Create the missing .monarchy/court.json and .monarchy/leadership.md from
the supplied templates. Keep any existing records. From the toolkit root,
run python3 -B bin/monarchy.py check --court .monarchy/court.json.

Give me the checkout path and actual result in this chat. If it passed,
ask what I’d like the Queen to work on first.
```

## Claude Desktop

Open **Code**, choose a **Local** environment, and use **Open folder…** to pick
an empty folder or your Monarchy checkout. Paste this into the **Code prompt
box**. [Claude Desktop setup](https://code.claude.com/docs/en/desktop-quickstart)

```prompt
Prepare Monarchy in this local Claude Code session. Work in the folder
I selected. Use the Monarchy checkout if it’s here. Otherwise clone
https://github.com/tylerhuntington/monarchy.git into a new monarchy
subfolder of the empty folder.

Read the toolkit’s AGENTS.md, roles/queen.md and docs/quickstart.md.
Create .monarchy/court.json and .monarchy/leadership.md from the templates
only if missing. From the toolkit root, run
python3 -B bin/monarchy.py check --court .monarchy/court.json.

Tell me the checkout path and the actual result here. If it passed, ask
for my first task. Keep setup in this Code conversation.
```

## Give the Queen her first brief

A fresh setup reports `"valid": true` and `"tasks": 0`. The task count comes from
the watch list, so a reused checkout can have entries. If setup stops, the agent
can tell you which step needs attention in the same chat.

Tell the Queen what you want to learn about your project. For example, “Find
where CSV exports are built and show me the relevant files.” For delivery to a
separate agent in Conductor Cloud, answer the Queen’s setup questions in the
same chat. [Toolkit runtime setup](https://github.com/tylerhuntington/monarchy/blob/2f67b31eb5c0a5f63539d1de29e1a933a9ace4fe/docs/runtime.md)

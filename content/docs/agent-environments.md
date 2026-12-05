# Start Monarchy in your coding app

Choose your app below. Select **Copy prompt** and send it as your first message.
The agent prepares the Queen’s working files and runs the check for you.

[Claude Desktop](#claude-desktop) · [Codex Desktop](#codex-desktop) · [T3 Code](#t3-code) · [Conductor (Local)](#conductor-local) · [Conductor Cloud](#conductor-cloud) · [Orca](#orca)

Use a signed-in coding agent with shell access, Git, and Python 3.9 or later
on macOS or Linux. A fresh checkout also needs access to GitHub.

## Claude Desktop

Open **Code**, choose a **Local** environment, and use **Open folder…** to pick
an empty folder or your Monarchy checkout. Paste this into the **Code prompt
box**. [Claude Desktop setup](https://code.claude.com/docs/en/desktop-quickstart)

```prompt
Prepare Monarchy in this local Claude Code session. Work in the folder
I selected. Use the Monarchy checkout if it’s here. Otherwise clone
https://github.com/tylerhuntington/monarchy.git into a new monarchy
subfolder of the empty folder.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

Read the toolkit’s AGENTS.md, roles/queen.md and docs/quickstart.md.
Create .monarchy/royalty.json and .monarchy/leadership.md from the templates
only if missing. From the toolkit root, run
python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Tell me the checkout path and the actual result here. If it passed, ask
for my first task. Keep setup in this Code conversation.
```

## Codex Desktop

In the Codex desktop app, start a local chat in an empty folder or your Monarchy checkout. Paste this
as the **first message**. The same prompt works in an interactive Codex CLI
session opened in that folder. [Codex setup](https://github.com/openai/codex#quickstart)

```prompt
Set up Monarchy in the folder open in this Codex session. Reuse an existing
Monarchy checkout here, or clone https://github.com/tylerhuntington/monarchy.git
into a new monarchy subfolder in the empty folder I selected.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

Read AGENTS.md, roles/queen.md and docs/quickstart.md in the toolkit.
Create the missing .monarchy/royalty.json and .monarchy/leadership.md from
the supplied templates. Keep any existing records. From the toolkit root,
run python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Give me the checkout path and actual result in this chat. If it passed,
ask what I’d like the Queen to work on first.
```

## T3 Code

Choose **New thread → No project** and paste this into the message box. If you
already have a Monarchy project, a new thread there works too. [T3 Code threads](https://t3.codes/docs/thread-sidebar)

```prompt
Set up Monarchy for me in this T3 thread. Use the toolkit if it’s already
open here. Otherwise clone https://github.com/tylerhuntington/monarchy.git
into a fresh monarchy folder in this thread’s scratch space. Keep an
unrelated project untouched.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

From the toolkit root, read AGENTS.md and roles/queen.md. Follow
docs/quickstart.md to create the missing .monarchy/royalty.json and
.monarchy/leadership.md from their templates. Preserve existing records.
Run python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Tell me where the checkout is and what the check actually returned. If it
passed, ask what project I’d like help with. Keep setup in this thread.
```

## Conductor (Local)

On your Mac, use **Open GitHub project** to add `tylerhuntington/monarchy`,
or **Open project** to select your existing clone. In the local workspace
Conductor creates, paste this as the **first message in an agent chat**.
[Local workspace setup](https://www.conductor.build/docs/first-workspace)

```prompt
Set up Monarchy for me in this Conductor (Local) chat. Check that
CONDUCTOR_IS_LOCAL is 1 before creating files. If it is 0, point me to
the Cloud recipe instead. Work in the Monarchy worktree at
CONDUCTOR_WORKSPACE_PATH. Leave my original checkout untouched.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

Read AGENTS.md and roles/queen.md here. Create .monarchy/ and copy
examples/royalty.json to .monarchy/royalty.json and templates/leadership.md
to .monarchy/leadership.md only where the destination is missing.
Run python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Tell me the worktree path and the actual result. If it passed, ask which
local project and read-only task I want to start with. Use Conductor’s
local workspace and chat controls for any delegation I authorize, and
bring the result back here.
```

Local workspaces have their own working files. Conductor can coordinate local
agents through the app. Monarchy’s CLI for tracking assignments and delivering
them to other sessions runs against Conductor Cloud.
[Local agent controls](https://www.conductor.build/changelog/0.95.0-agents-that-manage-your-local-workspaces) · [Monarchy’s Conductor integration](/docs/conductor)

## Conductor Cloud

In your Cloud organization, press **⌘N**, choose the Monarchy repository or
your fork, and paste this as the **first task in the new repository workspace**.
If the repository is missing from the picker, add it to the Cloud Computer
and wait for its build to finish. [Cloud onboarding](https://www.conductor.build/docs/cloud/getting-started) · [Cloud Computer setup](https://www.conductor.build/docs/cloud/cloud-computer)

```prompt
Set up Monarchy for me in this Conductor Cloud chat. Check that
CONDUCTOR_IS_LOCAL is 0 before creating files. If it is 1, point me to
the Local recipe instead. Work in the Linux checkout at
CONDUCTOR_WORKSPACE_PATH. Run the setup there so the Queen’s records
stay with this cloud workspace.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

Read AGENTS.md and roles/queen.md here. Create .monarchy/ and copy
examples/royalty.json to .monarchy/royalty.json and templates/leadership.md
to .monarchy/leadership.md only where the destination is missing.
Run python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Report the actual result here. If it passed, ask which project and
read-only task I want. After I answer, follow this checkout’s
docs/conductor.md and docs/runtime.md. Confirm the required settings
with me, verify the Emissary and task sessions, then have the Emissary
deliver the assignment and bring the checked result back to this chat.
If the CLI cannot reach a required session, tell me which step is blocked.
```

The workspace’s **Cloud terminal** uses the same Linux checkout as the agent.
If you sync files to your Mac, that copy updates from the cloud in one
direction. [Cloud workspace guide](https://www.conductor.build/docs/cloud/working-with-cloud-workspaces) · [Workspace variables](https://www.conductor.build/docs/cloud/environment-variables)

## Orca

Open a local workspace and start a coding agent. Paste this into **the agent’s
prompt** in that workspace. [Orca’s first-session guide](https://orca.dev/docs/first-session)

```prompt
Set up Monarchy from this local Orca workspace. If its worktree is the
toolkit, use it. Otherwise clone https://github.com/tylerhuntington/monarchy.git
into a separate writable folder outside the project worktree. Leave the
project itself alone.
When creating .monarchy/royalty.json, copy an existing Monarchy watch list
if there is one. Use the empty example for a fresh setup.

In the toolkit, read AGENTS.md, roles/queen.md and docs/quickstart.md.
Create .monarchy/royalty.json and .monarchy/leadership.md from the templates
where missing. Keep existing records. From the toolkit root, run
python3 -B bin/monarchy.py check --royalty .monarchy/royalty.json.

Reply here with the checkout path and actual result. If it passed, ask
which project I want to work on. Keep setup in this workspace session.
```

## Give the Queen her first brief

A fresh setup reports `"valid": true` and `"tasks": 0`. The task count comes from
the watch list, so a reused checkout can have entries. If setup stops, the agent
can tell you which step needs attention in the same chat.

Tell the Queen what you want to learn about your project. For example, “Find
where CSV exports are built and show me the relevant files.” For delivery to a
separate agent in Conductor Cloud, answer the Queen’s setup questions in the
same chat. [Toolkit runtime setup](/docs/runtime)

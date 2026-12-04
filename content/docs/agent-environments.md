# Start Monarchy in your coding app

Open the toolkit in your coding app and give the Queen a small job. In one reply,
you’ll see whether the sample configuration is valid and which role would handle
your next assignment.

You need an agent you can already use and Python 3.9 or later in the checkout
where it runs. These steps use macOS or Linux. The first exercise uses the
public toolkit and one conversation. Conductor Cloud also supports Monarchy’s
runtime for delivering assignments to other sessions.

**For Orca, Codex or Claude Desktop**, use an existing toolkit checkout or run
this command in the directory where you keep local projects. T3 Code and
Conductor can get the repository when you create their project or workspace.

```sh
git clone https://github.com/tylerhuntington/monarchy.git
```

## T3 Code

In **Add Project**, paste `https://github.com/tylerhuntington/monarchy.git`.
Once the clone is ready, start a thread in the **monarchy** project, choose the
current checkout and select an authenticated agent. Send the [first brief](#give-the-queen-her-first-brief)
in that thread. [T3 Code project setup](https://t3.codes/docs/source-control)

## Conductor

In Conductor Cloud, create a workspace for the toolkit repository,
`tylerhuntington/monarchy`. If your organization manages its own fork, select
that fork. Start an agent in this workspace and send the
[first brief](#give-the-queen-her-first-brief). The agent runs the check in the
cloud checkout. To repeat it yourself, use the workspace’s **Cloud terminal**.
[Set up Conductor Cloud](https://www.conductor.build/docs/cloud/getting-started) ·
[Cloud terminals](https://www.conductor.build/docs/cloud/working-with-cloud-workspaces)

For a live assignment after the exercise, keep the Queen and Secretary in the
toolkit workspace and create a separate cloud workspace for the target project’s
00-Agent. Use `docs/quickstart.md` and `docs/runtime.md` **in your toolkit
checkout** to register the sessions and deliver the first brief. Current toolkit
releases require confirmed project settings before registration.
[Toolkit runtime setup](https://github.com/tylerhuntington/monarchy/blob/2f67b31eb5c0a5f63539d1de29e1a933a9ace4fe/docs/runtime.md)

## Orca

Select **Add Repo** and choose the cloned `monarchy` folder. Use **+** next to
the repository to create a local workspace. Choose your agent in the workspace
launcher and send the [first brief](#give-the-queen-her-first-brief) there.
[Orca’s first-session guide](https://orca.dev/docs/first-session)

## Codex

Open the cloned `monarchy` folder as a local project in the Codex app and start
a conversation there. If you use the CLI, open a terminal in the toolkit root
and start the interactive session with this command.

```sh
codex
```

Send the [first brief](#give-the-queen-her-first-brief) in the local session.
[OpenAI’s Codex setup guide](https://github.com/openai/codex#quickstart)

## Claude Desktop

Open **Code** in the Claude desktop app. Under the prompt box, choose the
environment in the **Local** group. Open the folder selector beside it, select
**Open folder…**, and choose the cloned `monarchy` folder. Send the
[first brief](#give-the-queen-her-first-brief) in that Code session.
[Claude Code desktop quickstart](https://code.claude.com/docs/en/desktop-quickstart)

## Give the Queen her first brief

Paste this into the conversation you opened in your app.

```text
Act as the Queen for a read-only orientation to this Monarchy checkout.
Read AGENTS.md and roles/queen.md. From the toolkit root, run:
python3 -B bin/monarchy.py check --court examples/court.json
Report the actual result here. Who would coordinate my next assignment,
and where would I receive the checked result? Cite the relevant role file.
Keep this exercise in this session. Leave project files untouched.
```

Look for `"valid": true` and `"tasks": 0` in the reply. Zero is expected because
the sample watch list is empty. The role file should explain that the Secretary
coordinates assignments and the Queen brings checked results back to this
conversation. If Python cannot find `bin/monarchy.py`, reopen the toolkit root,
the folder containing `AGENTS.md`, `bin/` and `roles/`, then repeat the brief.

To see how a task moves between roles, read [Meet the Royalty](/docs/how-it-works).
For the scope of the runtime and its native session checks, read
[implementation limits](/docs/limits).

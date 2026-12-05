# Build your fleet

Start with one conversation and one task. [Copy the prompt for your coding app](/docs/agent-environments)
and send it in a new chat. For the live assignment below, choose Conductor Cloud.
Tell the Queen what you want investigated. Her Emissary handles assignments,
follow-ups and review, and the Queen brings the answer back to you.

The commands below show what the agents run. You can also use them to check
your setup by hand.

You need Python 3.9 or later on macOS or Linux, plus Bash and jq for the upstream
compatibility test. Live work also needs the Conductor CLI with access to your
cloud sessions. GitHub PR reads need an authenticated `gh` CLI. The Queen asks you to confirm recommended
role profiles and your time zone before the first dispatch. Use agent and model
access you already have. See [project configuration](configuration.md).

## 1. Check the package

In a terminal, clone the repository and enter it:

```bash
git clone https://github.com/tylerhuntington/monarchy.git
cd monarchy
python3 bin/monarchy.py check --royalty examples/royalty.json
python3 -m unittest discover -s tests -v
```

The check command prints `"valid": true` with zero tasks. The tests should pass
without credentials or network access. They exercise the record layer, transport
fixtures, skill packages, and an isolated First Mate outcome store. They do not
launch a live agent team or prove that an agent follows a skill correctly.

## 2. Give the Queen a home

Open this repository in a dedicated **Conductor cloud workspace**. This workspace
holds the Queen and Emissary; project changes happen in separate task
workspaces. The cloud workspace has its own checkout, so run the remaining file
commands there, from its Monarchy root.

The setup prompt creates any missing private working records from the templates.
For manual setup in a fresh checkout, the equivalent commands are:

```bash
mkdir -p .monarchy
cp -n examples/royalty.json .monarchy/royalty.json
cp -n templates/leadership.md .monarchy/leadership.md
```

These files are gitignored. On a disposable machine, the agents save important
handoffs in an approved durable location before giving up the workspace.

The runtime's canonical task state is a private SQLite database outside the
checkout. `.monarchy/royalty.json` is only the observer's watch list; it does not
replace the journal. The Emissary follows [the runtime setup](runtime.md) to
register the existing sessions before sending a task. Creating the working
files alone starts no watcher, agent, or service.

If you prepared the workspace by hand, give your chosen agent this first brief:

> Act as the Queen using AGENTS.md and roles/queen.md. Set up this agent team for
> the project I specify. Keep a leadership record, use an Emissary for
> coordination, and follow each project's existing rules. Keep my requests,
> status updates, important decisions, and results in this conversation. Start
> with one read-only task. Ask for missing project or model choices before dispatch.

This authorizes setup of that team and the bounded task, not changes to every
repository the agent can access. The Queen records the project, model choices,
report route, and limits, then uses [the Conductor guide](conductor.md) to arrange
the Emissary and task session. Monarchy does not install a service or hooks.

## 3. Try one assignment

Give the Queen an outcome such as:

> In my project, find where CSV exports are built. Return a short explanation
> with file references. Do not change files or publish anything.

The Queen records the brief and endpoint. The Emissary selects the
[skills and project instructions](skills.md) the 00-Agent needs, registers its
native binding, then prepares and explicitly delivers the assignment through
[the runtime](runtime.md). The Emissary starts with an existing session whose
observed profile matches the requested one. The current CLI cannot explicitly
disable fast mode when creating a session.

When an assignment needs status monitoring, the Emissary adds a row to `.monarchy/royalty.json` using
[the task format](observer.md#register-the-work). Its `repo` must match the native
workspace's repository. The runtime adapter checks that association; the separate
observer does not.

## 4. Get the result in the Queen's thread

You can ask the Queen for progress at any point. The Emissary handles routine
questions and follow-ups while the work is underway.

When the 00-Agent finishes, the Emissary ingests its native report and checks the
file references. Independent review ties the result to the exact source revision
before it reaches the Queen's results inbox. The Queen returns the explanation
and evidence in your conversation.

If the result is incomplete, tell the Queen what's missing. She routes the
follow-up through the Emissary within the original assignment, or asks about any
new scope.

### Optional: inspect the machinery

To inspect the task yourself, run this from the Monarchy root in the cloud
workspace:

```bash
python3 bin/monarchy.py status --royalty .monarchy/royalty.json
```

You should see the task's session status with an empty `errors` list. An idle
status means the turn ended, not that the requested outcome passed.

If a session needs replacing along the way, the Emissary arranges the handoff.
The successor checks the saved request and decisions before accepting the work.
[Passing the Crown](succession.md) explains how that transfer works.

## Next

Once the first result is in, you can give the Queen a build task. The Emissary
arranges independent review and schedules the next check for longer work.
The [watcher](observer.md#wait-for-a-change) and [runtime guide](runtime.md)
explain those checks, decision answers and delivery recovery. See the
[implementation limits](limits.md) for what ongoing supervision requires.

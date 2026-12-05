# Run your fleet

Give the Queen your task in her chat. The Emissary uses a private SQLite
journal to track assignments, reports, decisions and delivery receipts. The
commands below show how the team handles a task in Conductor Cloud. An
operator can also run them directly.

Each command does one job and exits. Continued supervision requires an active
Emissary or host to run the next check. See [qualification](planning/firstmate-adoption.md)
for the limits of unattended operation.

## Give the Emissary a brief

Run commands from this checkout with Python 3.9 or newer. Keep the database and
input files in a private directory outside the repository. The examples use
`/path/to/private/royalty.sqlite3`; replace it with your own path.

The Queen first confirms the project’s role profiles and time zone with you.
The Emissary uses the [pinned project configuration](configuration.md#found-and-pin)
to register the assignment. For a read-only investigation, the task file looks
like this.

```json
{
  "task_id": "investigate-tests",
  "repository": "example/project",
  "owner": "22222222-2222-4222-8222-222222222222",
  "metadata": {
    "authority_ref": "reference-to-the-original-user-request",
    "execution_mode": "read-only",
    "agent_name": "Investigate tests",
    "brief": "Investigate the failing test. Report evidence. Do not change files.",
    "royalty_id": "my-installation",
    "binding": {
      "workspace_id": "11111111-1111-4111-8111-111111111111",
      "session_id": "22222222-2222-4222-8222-222222222222",
      "repo": "example/project"
    },
    "emissary_binding": {
      "workspace_id": "33333333-3333-4333-8333-333333333333",
      "session_id": "44444444-4444-4444-8444-444444444444",
      "repo": "example/project",
      "profile": {"agent": "codex", "model": "explicitly-selected-model", "effort": "high", "fast_mode": false}
    }
  }
}
```

For a new task session, `metadata.agent_name` supplies its readable descriptor.
`"Investigate tests"` becomes `00-investigate-tests`; `"00-docs"` keeps a single
prefix. Omit it to derive the name from the task ID. Existing session names and
native identities are preserved when sending another assignment.

Registration fills in the 00-Agent profile from the approved configuration. Use the
actual native IDs and the Emissary session’s confirmed profile. The 00-Agent binding must
match the task owner and repository. The Emissary may live in another workspace
or repository. Give the 00-Agent the value of `royalty_id`, task ID, assignment generation and
Emissary destination, plus the project's own rules and selected
[skill package](skills.md). A reference to permission does not broaden it.

```sh
python3 -m monarchy --state /path/to/private/royalty.sqlite3 register /path/to/private/task.json
python3 -m monarchy --state /path/to/private/royalty.sqlite3 prepare-dispatch investigate-tests
python3 -m monarchy --state /path/to/private/royalty.sqlite3 deliver OPERATION_ID
```

Preparation only journals the intent. `deliver` is the explicit external action.
For a fresh session in an existing workspace, reserve a new session UUID in the
binding and add `--new-session` to `prepare-dispatch`. The current CLI cannot
explicitly turn fast mode off for a new session, so that profile is held before
creation. Existing sessions with fast mode off can still receive messages.
Creating workspaces remains
a host action; the adapter does not pretend an ambiguous workspace create is safe
to repeat.

## Keep the chatter off the throne

00-Agents send the [native report envelope](conductor-transport.md) to the Emissary.
The Emissary ingests its native event ID, then takes one bounded pass:

```sh
python3 -m monarchy --state /path/to/private/royalty.sqlite3 ingest investigate-tests NATIVE_EVENT_ID
python3 -m monarchy --state /path/to/private/royalty.sqlite3 tick investigate-tests
python3 -m monarchy --state /path/to/private/royalty.sqlite3 status investigate-tests
```

Explicit routine progress stays quiet. Blockers, failures, uncertain reports and
completion claims go to the Emissary's inbox. Decisions go to the Queen.
Unfamiliar reports stay visible for diagnosis. A report from another assignment
cannot take over the current task.

```sh
python3 -m monarchy --state /path/to/private/royalty.sqlite3 inbox --actor emissary
python3 -m monarchy --state /path/to/private/royalty.sqlite3 inbox
```

After handling an outcome, the Emissary or Queen acknowledges it with
`ack PRESENTATION_ID OUTCOME_ID...` under the same actor. Reading the inbox
leaves its entries pending. A decision stays open until the Queen records the
owner’s answer.

Routine progress stays with the Emissary. The Queen can read her inbox.
A [journaled forward](conversation.md) can bring her a decision or a checked
result when the host has confirmed that the prompt is clear. An open prompt or
unknown prompt state holds the forward. The native CLI needs separately
qualified [prompt hooks](prompt-hooks.md) to observe that state.

## Take an answer back to the 00-Agent

The Queen obtains your answer through the host's trusted owner conversation.
She records a JSON answer and that message's reference:

```sh
python3 -m monarchy --state /path/to/private/royalty.sqlite3 answer DECISION_ID /path/to/private/answer.json --revision 1 --owner-message TRUSTED_OWNER_REFERENCE
python3 -m monarchy --state /path/to/private/royalty.sqlite3 prepare-answer DECISION_ID
python3 -m monarchy --state /path/to/private/royalty.sqlite3 deliver OPERATION_ID
```

`answer.json` is an object, for example `{"text": "Keep the original scope."}`.
The journal retains it; it does not authenticate a person. A native message with
no sender metadata is not proof that the user approved anything. Never turn a
00-Agent's claimed permission into an answer.

An answer is tied to the decision revision and 00-Agent generation. After a handoff,
the Emissary must reconcile the old obligation explicitly. It cannot quietly
send the old answer to a replacement 00-Agent.

## Check the work before calling it done

A 00-Agent’s completion report needs a full source revision. The Emissary
arranges an independent review. The reviewer checks that revision, reads the
current revision back from the repository, and supplies an evidence file.

```json
{
  "source_revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "observed_revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "reviewer": "independent-review-session",
  "evidence": {"checks": ["Exact command, result and durable evidence link"]}
}
```

```sh
python3 -m monarchy --state /path/to/private/royalty.sqlite3 verify investigate-tests /path/to/private/review.json
```

Verification refuses a stale source, a review by the assigned 00-Agent, unanswered
decisions, undigested reports, or unfinished delivery. Accepted evidence creates
a result in the Queen inbox. These checks validate the record contract; the
reviewer still has to run the checks and supply honest evidence.

## Pick up where you left off

Use the same database after a restart. `tick` resumes an unfinished event claim.
`inbox` returns the unprocessed presentation. `deliver` reconciles an uncertain
operation using its original native identity; it does not send it again.

An unknown result stays unknown until readback proves otherwise. Do not delete
it, replace its ID, or start a second 00-Agent to make the warning go away. Session
idle status alone proves neither completion nor that subprocesses have stopped.
Keep one Emissary writer per team. These cooperative records do not isolate
hostile processes running as the same operating-system user.

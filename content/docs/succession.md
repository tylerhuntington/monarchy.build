# Passing the Crown

When an agent needs a fresh session, Monarchy handles the handoff for you.
You keep directing the work through the Queen. Behind the scenes, the Secretary
arranges the transfer, and the incoming agent checks where the work stands before
continuing. Even when the Queen herself changes sessions, your brief, decisions
and open questions travel with the work. Within the authority you’ve already
given, the team can make that transfer without asking you to start it or brief
the replacement.

## Before a planned handoff

Before it runs short of context, the outgoing agent writes a
[handoff record](../templates/handoff.md). It saves your request, the authority
for the assignment, decisions already made, exact source revisions, completed
checks and unfinished work. It also lists any running commands or external
actions whose outcome is still unclear.

## How the transfer works

1. **Prepare.** The outgoing agent saves the record and supporting files where
   the successor can reach them after the old workspace closes.
2. **Settle.** The outgoing agent stops writing. The Secretary checks what
   happened to running commands and deployments, even if the session shows as idle.
3. **Assign.** The Secretary records who will take over and under what authority.
   For a change of Queen or Secretary, the [leadership record](../templates/leadership.md)
   identifies both sessions and the existing succession grant or your explicit approval.
4. **Verify.** The successor compares the brief and handoff with the actual
   files, session state and outstanding decisions. Until it accepts, the work
   stays on hold and the designated coordinator remains responsible for recovery.
5. **Accept.** The successor records its acceptance and next action. The team
   updates the task’s session binding before work resumes. A returning predecessor
   checks the ownership record and leaves the work with its successor.

For example, if you approved a fix and left deployment undecided, the incoming
Queen carries forward your approval for the fix. Deployment stays an open question.

## If the old session disappears

The Secretary recovers the last saved record and checks it against the branch,
sessions and running processes. If a push or deployment may already have
succeeded, the Secretary checks the outcome before anyone retries it. The
successor can then verify and accept the recovered assignment.

If the Secretary is unavailable, the Queen coordinates recovery. You hear from
her when a decision is still yours or the team needs authority beyond what you
already granted. If neither leader is available, you designate a replacement
through your trusted owner channel. The replacement can work from the saved
records without asking you to reconstruct the conversation.

## What the runtime checks

The agents supervise the handoff using the [checkpoint, handoff and recovery skills](skills.md).
When the Secretary changes a task’s binding, the [record layer](runtime-records.md)
advances its assignment generation and rejects new reports from the former owner.
It blocks reassignment while a delivery is in flight or its outcome is unknown.

The Secretary checks separately that the old session has stopped writing.
The observer can report a changed binding, but the participating agents establish
who has authority and complete the transfer. If all leadership sessions stop,
the saved records remain available for an authorized replacement to resume
coordination.

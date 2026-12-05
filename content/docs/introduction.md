# One conversation. An entire fleet.

Monarchy lets you rule a fleet of coding agents through one conversation.
Tell the Queen what you want done. Her Emissary assigns the work, follows up
with the 00-Agents and arranges review. The Queen brings you the checked result
or a question only you can answer. You can open the other sessions if you want
to see the work in progress.

## Meet the Royalty

| Role | The job |
| --- | --- |
| Queen | Your point of contact. Keeps the goal in view and brings back results and decisions. |
| Emissary | The Queen’s assistant. Assigns work, follows up, arranges reviews and manages handoffs. |
| 00-Agents | Build, investigate and review, each with a brief and a separate task workspace. |

Names tell you what an agent does: `00-tests`, `00-docs`, `00-build-fix`.
The two zeros are a nod to [the story of John Dee’s “007” signature](https://engines.egr.uh.edu/episode/896).
In the tale, the two circles stood for Dee’s eyes in service to Elizabeth I.
The actual job is less dramatic. Finish the assignment. Bring receipts.

## Keep the conversation going

*"The Queen is dead, long live the Queen."*

Even Queens run out of context. Before a planned change, the outgoing Queen
saves your brief, your decisions and the work still in flight. The Emissary
arranges the handoff. Your next Queen checks the record and picks up where the
last one left off. [Passing the Crown](/docs/succession) explains what happens
if a session ends unexpectedly.

## What you're setting up

Monarchy is a repository of role instructions, twelve orchestration skills and
an opt-in Python runtime. Conductor cloud is its first runtime integration.
The runtime keeps assignments, reports, decisions and delivery receipts in a
private SQLite journal. Each command does one job and exits; an active Emissary
still has to arrange the next check.

Cloning the repository starts nothing. You'll need your own agent access,
confirmed model profiles and Conductor Cloud sessions to run the native quickstart.
Your project's review, delivery and permission rules stay in force.

The bundled First Mate source is a pinned reference and compatibility fixture.
It helped shape the single-conversation approach and the coordination contracts;
it isn't the engine behind Monarchy.

## Start with one assignment

Give the Queen a small read-only investigation. The Emissary coordinates the
work and the Queen brings the answer back to you. [Build your fleet](/docs/quickstart)
walks through that first assignment.

For the machinery, read [Run your fleet](/docs/runtime) and the
[CLI reference](/docs/cli). Keep the [current limits](/docs/limits) close by as
you decide how much to delegate.

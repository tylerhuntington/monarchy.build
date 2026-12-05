# Meet the Royalty

You follow one conversation with the Queen. Behind it, the Emissary coordinates
the 00-Agents working on your request. The Queen brings back checked results, decisions that
need your judgment, and status when you ask for it.

## Your conversation with the Queen

Start with the outcome you want. Ask for progress in the same thread. Change
priorities there too. The Queen keeps the overall request in view and delegates
the work through the Emissary.

The Emissary chooses the 00-Agent and sends its work to a reviewer. When you
answer a question, the Queen makes sure your answer reaches the agent that
needs it. The other sessions are there if you want to inspect the detail.

## What comes back to you

Routine coordination stays with the agents: choosing the next step within an
assignment, sharing context, arranging review, and following up on unfinished work.

A choice comes back when it needs your judgment or authority. For example, a fix
may require changing behavior outside the agreed scope, or work may need access
you haven't granted. The Queen explains the situation, presents the tradeoff,
recommends a path, and says what is waiting on your answer. She passes that answer
back through the Emissary; you don't have to repeat it to each 00-Agent.

An update should tell you what changed and what it means. A final result should
say what was completed, what was checked, and what remains open. Evidence stays
linked so you can read it without turning every update into a technical report.

## Who does what

**The Queen** owns the conversation with you and keeps the goal in view. She
records the assignment, gathers the decisions that need you, and returns the
outcome. She delegates project code changes and their review.

**The Emissary** is the Queen’s assistant. The Emissary assigns work, follows up
on blockers and arranges independent checks. When a delivery needs another
attempt, the Emissary checks what happened before retrying. Routine updates
stay with the Emissary. The Queen gets decisions that need your judgment,
checked results and progress when you ask for it.

**00-Agents** build, investigate, and review in isolated task workspaces. Each gets
a brief and a completion condition. They report through the Emissary instead
of asking you to coordinate with the next 00-Agent.

## Follow one request

Suppose you ask the Queen to fix a broken CSV export and prepare a PR.

1. You describe the problem and the result you want in the Queen's thread.
2. Behind the scenes, the Emissary assigns the fix and arranges checks and a
   fresh review. 00-Agents resolve routine questions within the brief.
3. If a decision exceeds that brief, the Queen brings it back with context and a
   recommendation. You answer in her thread.
4. The team carries on within that answer's scope. The Queen returns the
   reviewed PR, verification results, and any remaining limits.

Small changes can go through Build and Review; uncertain work starts with Plan.
Findings go through Fix and fresh Review. Each project's own checks and delivery
rules still apply. Preparing a PR doesn't authorize deployment.

## One point of contact through a handoff

When an agent needs a fresh session, Monarchy carries your instructions forward.
The Emissary arranges an authorized successor. The incoming agent checks the
record against the work in progress before taking over. If it’s the Queen who
changes sessions, her successor brings any outstanding decision back to you.
[Passing the Crown](succession.md) covers planned handoffs and recovery.

The [runtime](runtime.md) keeps the assignments and receipts, handles reports,
and delivers work only through explicit commands. Its inbox lets the Queen pick
up decisions and checked results without a stream of routine messages. The
[twelve skills](skills.md) guide the team through that work.

Each runtime command exits after a bounded pass. The separate
[observer](observer.md) reads session and PR changes. An active Emissary still
arranges the next check; see [the limits](limits.md) before relying on unattended
operation.

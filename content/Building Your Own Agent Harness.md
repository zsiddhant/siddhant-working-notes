---
title: Building your own agent harness
description: The main components of an agent harness, and how I built each one on top of Claude and Codex.
tags:
  - ai
  - agentharness
draft: false
---

## What is a harness?

**Agent = Model + Harness**

A model on its own can't remember past sessions, run code or look up something new. The harness is the software around the model that does this for it. It runs the tools, manages the context and decides what needs approval.

## Why did I build my own?

This started as a side project. I wanted to understand what is actually involved in a harness, and I wanted control over my own memory and notes.

What I ended up with is a personal assistant that runs as a local web app. It has three themes, one for each kind of work I want help with:

- **Writing Partner** helps me elaborate, structure and review my drafts.
- **Mentor** explains a new concept and gives me a reading list.
- **Builder** takes a project from idea to working code.

I will continue adding more themes as new use cases come up.

![The Today screen, with a preference, an edit and a plan waiting for a decision](images/harness-today.png)

## Architecture: a custom harness on an existing runtime

```
┌─────────────────────────────────────┐
│        Personal AI application      │
├─────────────────────────────────────┤
│          MY CUSTOM LAYER            │
│                                     │
│  ✓ Personal knowledge base          │
│  ✓ Long-term memory                 │
│  ✓ System prompt for each theme     │
│  ✓ Skills and custom tools          │
│  ✓ Saved sessions                   │
│  ✓ Approval rules                   │
│                                     │
│  Next:                              │
│  ○ Business rules                   │
│  ○ Scheduling                       │
│  ○ Evaluations                      │
├─────────────────────────────────────┤
│       CLAUDE / CODEX RUNTIME        │
│                                     │
│  • Agent loop                       │
│  • Context compaction               │
│  • Resuming a conversation          │
│  • Subagents (Claude only)          │
├─────────────────────────────────────┤
│        Claude / Codex models        │
└─────────────────────────────────────┘
```


## 1. Context management

**Decides what information the model sees each time it is called.**

Key responsibilities:

- Constructing the system prompt
- Retrieving relevant knowledge
- Bringing in skills and tools when they are needed
- Compacting and summarising the context

What I built:

- **System prompt:** Each theme has its own prompt.
- **Knowledge base:** Every theme can search and read my notes, which live in a local Obsidian vault.
- **Skills:** A skill is a set of instructions for one kind of task. 
- **Tools:** There is one registry for all the tools. Adding my own means saving a small script with a description of its inputs.
- **Compaction:** I leave this to Claude and Codex for now.

![A concept brief in the Mentor theme, with a diagram and a reading list](images/harness-mentor.png)

## 2. Memory and session state

**Retains information across steps and sessions.**

It is easy to mix this up with context management. Memory determines what information is retained. Context management determines which of that information the model sees right now.

What I built:

- **Memory:** My preferences live in plain `SOUL.md` files. One applies everywhere, and each theme has its own. When I correct the agent, it can propose a preference to remember, which then gets added to the same Markdown file.
- **Sessions:** I can run multiple sessions at once. Each one is stored in a local SQLite database, so I can close the app and pick up the conversation later.

![The agent proposes a preference after a correction, with Save and Dismiss buttons](images/harness-memory.png)


## 3. Agent execution loop

**Drives the agent towards completing the task.**

The model asks for a tool, the harness runs it, and the result goes back to the model. This repeats until the model stops asking for tools.

Key responsibilities:

- Managing the iterations
- Handling tool calls and their responses
- Enforcing token, cost and time budgets
- Deciding when to stop or ask a human

What I built:

- **The loop:** Claude and Codex run the loop itself. My harness sits at the point where a tool is called, so it can block the call, ask me first or let it through.
- **Asking a human:** The agent can stop and send me a set of questions, and I can stop it at any time.
- **Budgets:** I haven't built token or cost limits yet.


![A Builder plan with acceptance criteria, waiting for approval](images/harness-builder.png)


## 4. Permissions and sandboxing

**Controls what the agent is authorised to do, and what it is technically able to do.**

Key responsibilities:

- Read and write permissions
- Human-in-the-loop approvals
- Filesystem and network isolation
- Credential management
- Resource restrictions

What I built:

- **Default permissions:** Every tool is either automatic or asks first. 
- **Approvals:** I see the exact change or command before it happens. I can accept it, reject it, or say what I'd like instead.
- **Secrets:** The file tools can't open `.env` files. 
- **Sandboxing:** This isn't part of the first version. 

![An edit to a draft, with the old text in red and the new text in green](images/harness-writing.png)


![The Tools page, showing which tools are automatic and which ask first](images/harness-tools.png)

## What's next

This is still in an MVP state, and there are a lot of improvements to be made. But I really enjoyed scratching the surface, and now I can go deeper in the next sections.
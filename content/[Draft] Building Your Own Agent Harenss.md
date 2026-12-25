---
title: building your own agent harness
description:
tags:
  - ai
  - agentharness
draft: true
---

# Why I Built My Own Harness

I built my own agent harness for two reasons. I wanted to learn how a harness works internally, and I wanted control of my memory and notes.

TODO: what did you want to control that Claude Code or Codex didn't give you? One example is enough.

It is built and in use. Today it works as my writing partner, and the other use cases below are planned.

# What is a Harness?

Agent = Model + Harness

A model on its own can't remember past sessions, run code or look up something new. The harness is the software around the model that does this for it. It runs the tools, manages the context and decides what needs approval.

# Custom Harness 

Now if we want to build our own harness, we will need a few things.

## Agent Loop

The agent runs in a while loop. The model asks for a tool, the harness runs it, and the result is fed back to the model. This repeats until the model stops asking for tools.

## Context Management 

Models can directly operate on the knowledge within their context window. This context can come from various places: 

1. Skills: A skill registry for each defined task, with the instructions defined by the human.
2. MCP/Tool Calls: 
	1. Web Search
	2. Read files
3. Knowledge base: 
	1. Local knowledge base
4. Memory: 
	1. Current Session
	2. Memory learned from corrected behaviour

### Memory

The concept is similar to AGENTS.md / SOUL.md, which define what is expected of the agent. Whenever a human corrects the agent, it can record the correction back in the same file.

TODO: do these corrections carry over to every session, or only within one theme?

## Context Rot 

[Context Rot](https://research.trychroma.com/context-rot?ref=blog.langchain.com) is when a model gets worse at a task as its context window fills up.  Two things help here.

**Compaction** shortens the conversation when the context window is nearly full. The SDK does this for me.

**Skills** load detailed instructions only when a task needs them, instead of all at the start.


This is how I put it together. 

## Architecture: Custom Harness Using an Existing Runtime

```
┌─────────────────────────────────────┐
│       Personal AI Application       │
├─────────────────────────────────────┤
│                                     │
│       YOUR CUSTOM LAYER             │
│                                     │
│  ✓ Personal knowledge base          │
│  ✓ Long-term memory                 │
│  ✓ Custom system prompts            │
│  ✓ Custom tools                     │
│  ✓ Skills                           │
│                                     │
│  Next:                              │
│  ○ Business rules                   │
│  ○ Scheduling                       │
│  ○ Evaluations                      │
│                                     │
├─────────────────────────────────────┤
│       CLAUDE/CODEX AGENT SDK        │
│                                     │
│  • Agent loop                       │
│  • Tool execution machinery         │
│  • Context compaction               │
│  • Session management               │
│  • Subagent infrastructure          │
│  • Permission infrastructure        │
│                                     │
├─────────────────────────────────────┤
│           Claude/Codex              │
└─────────────────────────────────────┘
```

Here, you reuse the infrastructure that Anthropic and OpenAI have already built and customise the agent's behaviour for your domain.

## Use Cases 

The plan is to use this harness as a personal assistant. It will act as a project manager wearing different hats. Only the Writing Partner works today.

1. Writing Partner:  
	1. Being an engineering leader, I have to write a lot of draft proposals for system architecture, new strategy and brainstorming. My usual process is to write down the first draft, and then I need help to elaborate on and review the rest of the points.
	2. I have also started to manage my personal notes, which I publish on my zsiddhant.github.io blog.
2. Mentor: Anytime I discover a new concept that I want to learn, I need help preparing an initial draft that gives me a brief on the concept, and then materials I can read or watch to go deeper.
3. Builder: From time to time I will run a project, for work or personal use, that I want to build from idea to execution. Here it will act as a coding agent.
4. Reviewer: 
	1. Code Review
	2. Document Review
5. Travel Planner

Let's call each of these tasks a theme, which I should be able to choose.

## Interface 

The normal mode of interaction is a local web app, but the UX will differ according to the theme/work that I am doing.


## Providers 

We will use the local Claude/Codex SDKs with custom system prompts for each theme. 


## Tools 

Initially, we will use general tools that work across all the themes. A few of the important tools: 

1. Local filesystem for personal knowledge base
2. Web search

Each tool will be a simple code/script execution. To add a tool, we will create its code/script and save it, and it will be executed when the tool is invoked.

## Session Management 

There can be multiple sessions running under each theme. Each session should persist locally in a SQLite-type database, so even if the application is closed we should be able to resume it. Initially, there is no need for sessions to refer to each other, so each one is completely independent.

We will use the SDKs' permissions, context compaction and subagents as they are.

TODO: which actions need your approval, such as file edits or commands?

# What I Learned

TODO: one or two things about how a harness works that surprised you while building this.


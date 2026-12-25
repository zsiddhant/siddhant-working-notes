---
title: A Sample Note
description: A small example showing how notes can be written and linked in this knowledge garden.
tags:
  - sample
  - getting-started
draft: true
---

# What is Harness? 

Agent = Model + Harness

A model on its own can't remember past sessions, run code or look up something new. The harness is the software around the model that does this for it. It runs the tools, manages the context and decides what needs approval.

## Why did I built on my own?

This just started as a side project where I wanted to understand the internal details about what all things are involved in the harness. While exploring that and seeing all the popular harness that have been built by everyone I felt the best way to experiment about it could only be to built something directly. So then first I started figuring out what all high level components are required in any harness.

## Context Management 

**Responsible for deciding what information the LLM should see at each invocation.**

Key Responsibilities : 
- System prompt construction
- Relevant knowledge retrieval
- Dynamic skill and tool invocation
- Context compaction and summarisation

Custom Harness : 
- System Prompt : Defining system prompt per theme. Each theme to have its own SOUL.MD defined. Initial themes to be considered : 
	- Writing Partner
	- Builder
	- Mentor
- Knowledge base retrieval : Access to local knowledge base stored in obsidian vault.
- Skill and Tool Registry : Having a global skill and tool registry.
- Context Compaction : Initially will rely on Claude/Codex SDK's to do the context compaction on their own.

## Memory & session state

**Responsible for retaining information across execution steps and sessions.**

Key Responsibilities : 
- **Memory** determines what information is retained.
- **Context management** determines which retained information is presented to the model right now.

Custom Harness : 
- Memory :  Any corrected behaviour by the human will be updated back in SOUL.MD
- Session Management : Having a capability to start multiple sessions and they will be stored locally so that can be resumed back.

## Agent execution loop

**Responsible for driving the agent towards task completion.**

**Key responsibilities**
- Managing execution iterations
- Handling tool calls and responses
- Enforcing token, cost and time budgets
- Determining when to stop or request human input

Custom Harness : 
- Will use Claude/Codex SDK agent loop in the initial version.


## Permissions & sandboxing

**Responsible for controlling what the agent is authorised and technically able to do.**

**Key responsibilities**
- Read and write permissions
- Human-in-the-loop approvals
- Filesystem and network isolation
- Credential management
- Resource restrictions


Custom Harness : 
- For each action there is a default permission already defined. It will be similar to any other harness Allow, Allow once, Always allow, Deny.
- Sandboxing : Currently not part of the MVP.

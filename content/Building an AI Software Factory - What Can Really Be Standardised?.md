---
title: What do enterprise need to create their software factory?
description:
tags:
  - ai
  - softwarefactory
draft: false
---

# ## **Background**

Yesterday, I was speaking to a friend who was exploring what he could build as a one-stop solution for enterprises looking to build their first version of an AI Software Factory.

While sharing my experience of attempting something similar within our organisation, I ended up articulating a mental model that I thought was worth sharing.

## **The problem with one-stop solutions**

Every company runs its Product Development / Software Development Lifecycle in its own unique way. And more often than not, this lifecycle is far from ideal. There are a lot of broken steps in between, yet somehow, it works for that company.

A few examples:

- Lack of technical documentation.
- Product requirements are not well documented.
- Production incidents and alerts have little to no documentation or playbooks.

Now, you could argue that all these things should be in place, that it's a ticking time bomb and could impact the organisation in the long run.

But practically speaking, a lot of it depends on which phase of business growth the company is in. Something that is a priority for one organisation might not even be on the roadmap for another.

With this context in mind, I find it difficult to imagine a one-size-fits-all solution for building an AI Software Factory.

However, I do believe there are a few foundational building blocks that every enterprise would need, irrespective of how they run their product development lifecycle.

### **Skills and MCPs** : 

Skills are essentially a defined set of instructions that help an agent perform a particular task consistently.

These instructions can be extremely localised to your organisation's processes, engineering practices and environment. The idea is to ensure that humans don't have to repeatedly guide an agent through the same set of steps.

Over time, building a library of such skills can reduce the amount of human intervention required for repetitive tasks while improving the consistency and accuracy of the output.

MCPs, on the other hand, can be extremely useful in enabling agents to interact with internal services and systems on their own. Instead of a human having to fetch and provide all the relevant information, the agent can get the current state and make more informed decisions.

### **Token Gateway** : 

At the rate at which the AI landscape is evolving, I don't think it makes sense to tie yourself to a single model provider.

I'm not suggesting that enterprises should keep switching providers out of FOMO, but rather that they should have the flexibility to choose models based on cost and accuracy.

Having a central gateway that acts as your internal OpenRouter would allow you to choose the right model for the task at hand, without having to change the underlying workflows every time a better model becomes available.

### **Knowledge Base** : 

No matter how capable the model is, if the context provided to it is not rich enough, the output will suffer.

Having a well-maintained knowledge base, from the repository level to the domain level, becomes extremely important.

And generating this knowledge base is only half the problem. The other half is ensuring that it continues to stay relevant as your systems and business evolve.

### **Internal SWE Benchmarks** : 

Public SWE benchmarks are a good starting point for understanding the capabilities of different models.

But how well a model performs on coding tasks from public GitHub repositories doesn't necessarily translate to how well it will perform on your organisation's codebase.

This is where I see a lot of value in building internal SWE benchmarks using actual engineering tasks that your developers work on.

It would give you a much better understanding of which model to choose for which type of task, while balancing accuracy and cost.

### **Infrastructure for Cloud Agents** : 

Enterprises need to provision a safe, isolated environment for agents to operate in, separate from their actual production infrastructure.

From a security perspective, agents should have access only to the resources they need, with scoped, read-only access to production systems wherever required.

Personally, I see this as one of the biggest unlocks for developers.

It's a paradigm shift from running everything locally and working on one task at a time to potentially having 10 agents working on independent tasks in the cloud in parallel.

## **Closing Thoughts** : 

I don't think enterprises can simply take an off-the-shelf AI Software Factory and expect it to work with their existing product development lifecycle.

What can be standardised, however, are the building blocks on top of which each enterprise can build its own factory.
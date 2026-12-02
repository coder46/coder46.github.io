---
title: Communicating effectively as a Tech Lead
date: 2026-12-02
description: A practical blueprint for communicating as a Tech Lead and keeping stakeholders informed, aligned, and satisfied.
tags:
  - Tech Leadership
  - Communication
---

As a Tech Lead, probably one of the easier parts of the job is "coding out" your plan. Years of executing well are what got you the Tech Lead job in the first place. Once you start leading your project, the things that your stakeholders care the most about are: Do you have a plan, and are you in control of the direction? A consistent plan with "managed" surprises is what you need.

Huge shoutout to [Noel](https://www.linkedin.com/in/noel-ds/) for introducing me to this framework. Here's the algorithm ;)

-------

As a hypothetical scenario, let's say you are leading a project to upgrade one of your agents from using GPT-5 to a newer SOTA model. Your stakeholders are the Product Manager, the Engineering Manager of a consumer team, and your team members.

### 1. Think in milestones

This was probably the most difficult step for me, as I was quite used to thinking of a plan as a bunch of to-do items. For example, I would consider this to be one of the steps in my plan:

> Update inference class to use GPT-6.1-sol

The issue with having an item worded like this in your plan is that it describes an implementation task. Milestones describe observable outcomes. A stakeholder doesn't need to know which class you changed; they need to understand what the change has achieved.

Instead, a milestone looks something like this:

> New model serves all production traffic

Another way to think in milestones is via a road trip analogy. Assume you are planning a road trip with your family from Toronto to New York. Some example milestones could be `Started from home` and `Reached Airbnb in New York`. Along the way, you get really hungry and plan to make a stop at a restaurant. So you add a milestone: `Grabbed food at McDonald's`. Your stakeholders (i.e., your family) don't care (yet) about what you are going to buy at McDonald's. They just care that you (the driver) are going to make a stop at McDonald's so that they can pursue their goal.

At the beginning of a project, set up a call with your stakeholders to decide on a bunch of initial milestones. You don't necessarily have to assign deadlines to each of your milestones, but you should have an idea of how many weeks you expect it will take to complete the project. A "neat" heuristic is to have one milestone per week. As you progress through the project, you can always add more milestones or update/drop existing ones.

This framework makes even more sense when you go back and read your plan after completing a project (try it!).

### 2. Update your milestones weekly

Towards the end of a week, meet with your internal team to figure out which milestones have been reached. This should get you a one-line status update for your project too.

Based on work done during the week, you might realize that certain milestones need to be added or changed. And that's totally alright! Plans are supposed to evolve.

You can also plan out which milestones you aim to reach in the following week. This gives your team a tangible direction to follow.

### 3. Broadcast updates weekly

At the end of a week, once you have reached internal consensus with your team on the status of your project, it's time to update your stakeholders. Follow these steps:

1. Create a Slack channel (if one doesn't exist already) that's purpose-built for this project. Include all stakeholders.
2. Come up with a fixed style/pattern for your updates so that, over the course of the project, your updates become easier to follow and even predictable. A consistent format helps stakeholders find the information they need. Trust comes from accurate updates, following through on commitments, and raising problems early. I use the following pattern:

```
Hi team! @here 👋 Updates for this week:

Objective: <This remains mostly constant for the duration of the project>
Status: <You get this from your weekly internal team sync>

Milestones:
* [✅] Milestone 1
* [✅] Milestone 2
* [🚧] Milestone 3
* [🚧] Milestone 4
* [ ] Milestone 5

This week:
* <You can add in some details about what happened this week, geared towards more technical stakeholders>

Next week:
* <Add in which milestones you are targeting for next week>
```

In the above update, milestones 1 and 2 are completed, 3 and 4 are in progress, and 5 has not yet started.

-----

I have been following this framework for the past few months, and some observations/benefits that have stood out for me are:

* I spend less time fleshing out intricate details about the project on Day 1 and instead start visualizing what a stakeholder expects from me at the end of the project.
* Once you visualize the end state/milestone of a project, it's easy to apply divide-and-conquer and break up the project into high-level chunks, then plan end states/milestones for each of those chunks.
* Be careful that you don't spend too much time thinking about breaking up your project to find milestones on Day 1. Accept that your plan will evolve as you reach your milestones.
* At the end of a project, going to your project's Slack channel and seeing how you gradually "green-ticked" your milestones over the weeks is super satisfying! :)
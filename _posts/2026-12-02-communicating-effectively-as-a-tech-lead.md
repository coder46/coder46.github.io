---
title: Communicating effectively as a Tech Lead
date: 2026-12-02
description: A practical blueprint for communicating as a Tech Lead and keeping stakeholders informed, aligned, and satisfied.
tags:
  - Tech Leadership
  - Communication
---

As a Tech Lead, probably one of the easier parts of the job is "coding out" your plan. Years of executing well is what got you the Tech Lead job in the first place. Once you start leading your project, the things that your stakeholders care the most about is - do you have a plan and are you in control of the direction ? A consistent plan with "managed" surprises is what you need

Huge shoutout to Noel D'souza for introducing me to this ideology, here's the algorithm ;)

As a hypothetical scenario, lets say you are leading a project to upgrade one of your agents from using GPT-5 to a newer SOTA model. Your stakeholders are the Product Manager, Engineering Manager of a consumer team, and your team memebers 

### 1. Think in milestones 

This probably was the most difficult step for me as I was quite used to thinking of a plan being a bunch of to-do items. For eg I would assume this being one of the steps in my plan 

> Update inference class to use GPT-6.1-sol

The issue with having an item worded like this in your plan is that its forward-facing and can get too specific. A stakeholder doesn't care what you change to upgrade the model. All they care is have we started using the new model ?

Instead a milestone looks something like this 

> Agent now uses GPT-6.1-sol

Another way to think in milestones is via a road trip analogy. Assume you are planning a road trip with your family from Toronto to New York. Some example milestons can be `Started from home` , `Reached Airbnb in New York` . Along the way you get really hungry and plan to make a stop at a restaurant. So you add a milestone `Grabbed food at McDonalds`. Your stakeholders (i,e Family) dont care (yet) about what you are going to buy at McDonalds, they just care that you (the driver) is going to make a stop at McDonalds so that they can pursue their goal

At the beginning of a project, set up a call with your stakeholders to decide on a bunch of initial milestones. You dont necessarily have to assign deadlines to each of your milestones but you should have an idea of how many weeks you expect it will take to complete the project. A "neat" hueristic is to have one milestone per week. As you progress through the project, you can always add more milestones or update/drop existing ones 

The milestone ideology makes even more sense when you go back and read your plan at the end of completing a project (try it !)

### 2. Update your milestones weekly

Towards the end of a week, meet with your internal team to figure out which milestones have been reached. This should get you a one-liner status update of your project too. 

Based on work done during the week, you might realize that certain milestons need to be added or changed. And that's totally alright ! Plans are supposed to evolve. 

You can also plan out which milestones you target to reach in the following week. This gives your team a tactile direction to follow 

### 3. Broadcast updates weekly 

At the end of a week, once you have reaced internal consensus with your team on the status of your project, it's now time to update your stakeholders. Follow these steps :

1. Create a slack channel (if one doesn't exist already) that's purpose-built for this project. Include all stakeholders
2. Come up with a fixed style/pattern for your updates so that over the course of the project, your updates become easier to follow and even predictable. This is a key strategy to get your stakeholders to trust you. I use the following pattern 
```
Hi team! @here 👋 Updates for this week :

Objective : <This remains mostly constant for the duration of the project>
Status : < You get this from your weekly internal team sync >

Milestones :
* [✅] Milestone 1
* [✅] Milestone 2
* [🚧] Milestone 3
* [🚧] Milestone 4
* [ ] Milestone 5

This week:
* <you can add in some details about what happened this week geared towards more technical stakeholders>

Next week:
* <Add in which milestones you are targetting for next week>
```

In the above update, milestones 1 and 2 are completed, 3 and 4 are in progress and 5 has not yet started


## The steps

<!-- Add the steps here. -->

## What success looks like

<!-- Describe how these steps lead to happy and satisfied stakeholders. -->

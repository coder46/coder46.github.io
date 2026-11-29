---
title: Déjà vu with ML Platforms
date: 2026-11-29
description: Building AI agents feels very similar to building ML Systems from 2010s
tags:
  - MLOPS
  - AI Agents
  - Careem
  - Yoda
---

Back in 2017 (10 years ago!) at Careem, I was a founding engineer on the ML Platform team. Yoda (as we later named the platform) was a platform we built to help our data scientists build and deploy ML models from their laptops to Flask APIs running on EC2 instances. I will probably do a whole separate blog post on how we built Yoda and the thinking behind it - but I distinctly remember at the time facing the classic build/buy decision. Although at the time it was a much easier decision to go down the Build route as the products in the market (Sagemaker, Hopsworks, etc) had too restrictive boundaries - and we needed much more freedom to achieve our team's purpose - "Democratizing access to ML across Careem" 

10 years later, as I now build AI Agents at Perceptyx - I am finding myself coming across the same Build/Buy decisions. This time its seems much harder and its across many verticals of the stack. i.e LangGraph/Strands, EKS/Agentcore, DynamoDB/Weaviate, Langfuse/Agentcore, etc 
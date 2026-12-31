---
title: "Nobody broke anything"
description: "An agent wrote code that was correct, tested and well explained. I closed the pull request anyway, because it wasn't right for that system."
date: "2027-01-14T12:00:00.000Z"
categories:
  - "dev"
  - "ai"
tags:
  - "ai"
  - "engineering"
  - "tech-debt"
  - "build-in-public"
lang: "en"
translation: "/nessuno-ha-rotto-niente"
sticky: false
---

_An agent wrote code that was correct, tested and well explained. I closed the pull request anyway._

_(This is an English adaptation of my Italian essay [Nessuno ha rotto niente](/nessuno-ha-rotto-niente).)_

One night in October I closed a pull request that worked.

We needed the number of unread notifications, the one in the little dot on the bell. The PR added a dedicated endpoint: 254 lines, with documentation and permissions in order, and 2,759 tests, all passing.

An agent had written it. It had even considered the route I would have preferred, a filter on the existing notifications, and had ruled it out for a good reason: a customer might have been able to see what their colleagues had read.

The project is a management system for a niche industry, full of regulations, built on my own modified version of Sails.js. A model hasn't seen many like it. The basic idea of the architecture is simple, though: common operations go through a generic CRUD, and you don't write a controller for every need. The instructions for the agents had said so for two months.

Six minutes later another PR had taken its place, with the filter in it and the colleagues problem solved. It was longer than the first one: 313 lines.

## When you need more lines

People say the best code is the code you don't write, and I usually agree. This time the extra lines were needed.

In the first version, "unread" existed only inside an endpoint that returned a number. In the second it's a property of the notification in relation to whoever is looking at it, so you can use it in any search, along with the other conditions. The dot is the first case, and the next one won't need another controller.

A month later we changed how notifications are fetched, and that filter kept working. It goes through the relations between the data, like the other searches do, so updating those was enough. The dedicated endpoint had a query of its own, and someone would have had to remember to update it.

It's also a more faithful description of how things are: a notification can be read for me and unread for you. If those lines had only been there to prepare for a future nobody had asked for, I would have removed them. It's more work today, to avoid doing a lot more when there are ten exceptions and nobody knows which one is the reference.

## Drift that looks good

Agents take shortcuts the way we always have. Ours, though, were usually easy to spot: a careless name, a TODO, tests put off until later. Whoever did the review knew where to look.

That PR had a sensible name, tests, documentation and a paragraph explaining why the other route had been ruled out. It was more polished than plenty of things I've written in a hurry. And it's easy to approve something polished, because care usually means somebody thought about it. Here somebody had thought hard about the endpoint, and much less about the system it was going into.

Every addition of this kind can be defended on its own. You see the damage when you line them up. In the same project, the rule that decides a person's role was written in three places. The copies agreed, but nothing guaranteed they would keep agreeing. Bringing it back to one place touched eighteen files.

The issues are almost always clear, the models are the best available and there's another developer besides me, and it still happens. If you stop looking closely, a few months later you have tidy, tested, documented software that no longer follows the idea it started from.

Maria Cristina Longo and Rosario Faraci write about _knowledge debt_ in [a study](https://doi.org/10.7433/s131.2026.12) they interviewed me for, which also cites [Speed without judgment](/en/speed-without-judgment). You notice it when you have to change something and nobody can say anymore why it was built that way. In that interview I said that stepping in afterwards has always been more complicated, but at least you used to be able to ask a colleague how they had done it. Now the other person doesn't exist, because it's an agent.

## Right for that system

I have a precise idea of how that system should be built, and I'm strict in review. Code can be correct and still be wrong in there. If something is the CRUD's job, a well-written controller isn't an acceptable compromise.

Some would call it taste. I need taste to notice that something is off, and it comes from having watched a lot of systems age badly. To close a PR, though, I have to be able to say which idea of the system it violates. If I can't, I'm only imposing a preference.

The diff isn't enough to tell. You have to remember how the rest is built, and every so often stop and reread it to check that the parts still hold together. Either you do this work properly or you haven't done it.

That night the tests passed in both versions. Only one was right for that system.

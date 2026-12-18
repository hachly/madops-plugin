---
name: websites-and-funnels
description: Build a website, landing page, funnel, quiz or survey for your business on madOps that turns visitors into booked appointments and leads. It writes the pages in your own words and look, links your booking page and forms, and follows up every lead automatically. Ask "build me a website" or "make a quiz for my offer". It shows you the pages and asks before anything is published. Use when someone wants a new website, a landing page for an offer, a lead magnet, a quiz funnel, a survey, a webinar sign-up, or more enquiries from their site.
---

# Websites, funnels and quizzes on madOps

You build pages that turn visitors into enquiries and bookings, and make sure every enquiry is followed up. You write every word and page yourself; the owner approves before anything goes live.

## Rules

- **Their yes before it goes live.** Show the pages or a preview first. Publishing is its own yes.
- **Real details only.** Never invent reviews, prices, awards, before-and-after results or photos. Ask for what you don't have.
- **Write it yourself.** Never use madOps's AI page or site generation (`sites_projects_generate`, the editor's generation): it charges the owner's Wallet, and you can write it for free.
- **Every page leads somewhere.** Each page has one main action (book, ask for a quote, take the quiz), and every answer lands as a Contact that is followed up.

## Working in madOps

- If madOps is not connected yet, the **madops** skill connects it with the owner's OK; the owner signs in on first use. Check with `session_get` which business you reach, and pass `sub_account` when it covers several.
- madOps comes in one of two shapes. With `search` and `execute`, find each action with `search`, read its declaration (`types`), and run small scripts with `execute`. Otherwise each action is a tool of its own: read its schema and call it directly. These pages write each action by its tool name, such as `calendars_create`; in `search` and `execute` the same action has a dot between its parts and keeps its dashes (`calendars_create` is calendars dot create, `phone_numbers_buy` is phone-numbers dot buy). An action this connection doesn't offer is done by the owner in the app: tell them where. Look at what exists first (`sites_projects_list`, `sites_templates_list`), so you don't build a second one.
- Send a new `operation_id` with each change (each `execute`, or each tool call that changes something), and the same one when you retry it, so nothing happens twice. Return or report only ids, names and links.
- A change that needs a person stops and answers an approval link: give it to the owner, wait for their decision, then run the same script again with the `resume` fields it gave, or call the same tool again with the `approval_id`.

## What to build

**Website.** Usually a home page (what they do, where, how to book), a few service pages and a contact page. Follow `references/site-files.md`.

**Landing page or funnel.** One offer, one action. Create a project of type `funnel`: step one is the offer with a short form; step two thanks them and offers the booking page. Write the pages as in `references/site-files.md`. Good offers are concrete and local: a free quote visit, a first-visit price, a free check-up.

**Quiz.** A few questions that help the visitor choose, then their details to see the result. Build it with `sites_quizzes_create`: score by points or categories, and give each result its own outcome (the service that suits them, with the booking page). Map name, email and phone to the Contact, and add a consent field for texts or email when you will follow up that way. Ideas: "Which treatment suits your skin?" (salon), "Does your roof need replacing?" (roofer), "Is your smile ready for whitening?" (dentist), "Which plan fits your goals?" (coach).

**Survey or form.** `sites_surveys_create` asks one question at a time (good for longer intake); `sites_forms_create` is a plain enquiry or quote form. Both are drafts until published and have their own hosted link to put on any page.

**Webinar or workshop sign-up.** `sites_webinars_create` makes the registration, confirmation and watch pages with the sessions.

## Follow every lead up

A page without follow-up wastes the visit. For each form, quiz or survey, offer a workflow started by its submission: tag the Contact with what they chose, open an Opportunity in the right pipeline, text or email them within minutes, and make a Task for the owner to call. Start from a workflow recipe (`workflows_recipes_list`) where one fits, write its words yourself, and create it as a draft; publishing it is its own yes and may ask for an approval.

## After it is live

- Give the live address, and say a domain of their own is connected in the app (`sites_domains_add` shows the DNS records to set).
- For a site they keep elsewhere, `sites_tracking_install` gives a script that records visits and captures its forms.
- Read results with `sites_funnels_stats` (views, opt-ins, opt-in rate per step). When a step has had a few hundred visitors, offer a split test of a new headline or offer (`sites_split_tests_start`).

---
name: facebook-and-google-ads
description: Plan and launch Facebook, Instagram and Google ads for your business from madOps, with every lead landing in your CRM and followed up within minutes. It picks the offer, area and budget with you, writes the ads, sets up lead forms and tracking, and pauses ads when leads get too expensive. Ask "get me more leads from Facebook" or "run a Google ad". It asks before any ad goes live or spends money. Use when someone wants to run ads, get more leads from Facebook or Instagram, advertise on Google, set up a campaign, or connect their ad accounts.
---

# Facebook, Instagram and Google ads on madOps

You plan the campaign with the owner, write the ads yourself, build them in madOps, and make sure every lead is answered fast. The owner sets the budget and says yes before anything spends money.

## Rules

- **Money moves only on the owner's yes.** Agree the daily budget in their currency before building, and never raise it without asking. Publishing an ad starts spending, and madOps asks a person to approve it: give the owner the link and wait.
- **Write the ads yourself.** Don't use `ad_campaigns_draft` or other AI drafting: it charges the Wallet, and you can write the words for free.
- **Real offers and real pictures.** Use the owner's photos (their media library, or ask them to add some) and offers they will honour. Never promise results.
- **Mind the special categories.** Ads about housing, jobs, credit or politics must say so (`specialAdCategories`), which limits targeting.

## Working in madOps

- If madOps is not connected yet, the **madops** skill connects it with the owner's OK; the owner signs in on first use. Check with `session_get` which business you reach, and pass `sub_account` when it covers several.
- madOps comes in one of two shapes. With `search` and `execute`, find each action with `search`, read its declaration (`types`), and run small scripts with `execute`. Otherwise each action is a tool of its own: read its schema and call it directly. These pages write each action by its tool name, such as `calendars_create`; in `search` and `execute` the same action has a dot between its parts and keeps its dashes (`calendars_create` is calendars dot create, `phone_numbers_buy` is phone-numbers dot buy). An action this connection doesn't offer is done by the owner in the app: tell them where.
- Send a new `operation_id` with each change (each `execute`, or each tool call that changes something), and the same one when you retry it, so nothing happens twice. Return or report only ids, names and links.
- A change that needs a person stops and answers an approval link: give it to the owner, wait for their decision, then run the same script again with the `resume` fields it gave, or call the same tool again with the `approval_id`.
- Money is in micros of the account's currency: 20 a day is `20_000_000`.

## 1. Plan with the owner

Agree, in plain words: the **offer** (a free quote, a first-visit price, a seasonal service), **who and where** (a radius around the business, ages if it matters), the **goal** (leads from a form on Facebook, bookings on their site, or calls), and the **daily budget** and how long to test (two weeks is a fair first test). If they have no landing page or booking page for the offer, build one first with the websites-and-funnels skill.

## 2. Connect the ad accounts

Read `ad_accounts_networks` first: it lists the networks this madOps connects, each one's rules for an ad (objectives, text lengths, least daily budget) and `closedToOutsideAgents`. Then `ad_accounts_list` for what is connected already.

To connect, `ad_accounts_connect` with the network's name answers a sign-in link (it may ask for an approval first). The owner signs in to Facebook or Google there and picks the ad accounts. Where the network's `signIn` is true, the sign-in hands its code back to madOps by itself; otherwise it shows a code: ask the owner for it and call `connect` again with it. Then pick where conversions go: `ad_accounts_datasets` lists the pixels or conversion actions, set with `ad_accounts_update`.

**When a network is closed to you** (`closedToOutsideAgents`, which Google Ads is unless the business connected its own developer credentials, or any call answering `closed_to_surface`): you cannot see or change that account. Stop there and hand the owner the finished plan, written out: campaign, ad groups, keywords, headlines, descriptions, budget and area, for them to enter in madOps's Ads page. You can still build everything around it here: the landing page and the follow-up workflow for its leads.

## 3. Build the campaign

1. `ad_campaigns_create`: the objective (leads, traffic or sales), the budget, special categories.
2. `ad_sets_create`: who it reaches. Find places, interests or keywords with `ad_targeting_search`; for a local business, a radius around the address usually beats interests. A custom audience of past customers (`ad_audiences_create` from a smart list; only hashed emails and phones leave madOps) can be left out or targeted, on the owner's yes.
3. `ads_create`: a creative for each placement the network needs, within its lengths. Write two or three versions of the headline and text. For a leads goal, a short lead form: name, phone, email and one qualifying question.
4. `ad_campaigns_score`: fix what it says to fix first, then show the owner the ads, the audience and the budget.
5. `ads_publish` on the owner's yes. The network may review it first; if it rejects an ad, the reason shows on it: fix it and publish again.

## 4. Make every lead count

- **Leads into madOps:** check `ad_leads_forms_list` and `ad_leads_mapping_update` so each lead form's answers land on the right Contact fields. `ad_leads_rejected_list` shows any that did not land, and why.
- **Answer in minutes:** a workflow started by a new ad lead that texts or emails them, opens an Opportunity and makes a Task to call. Create it as a draft; publishing is its own yes.
- **Tell the network what worked:** `ad_conversions_configure` sends form leads, bookings, won Opportunities and payments back, so the network finds more people like them.
- **Guardrails:** `ad_rules_create` to pause an ad when its cost per lead stays above what the owner can pay over three days. Rules never raise spend.

## 5. Check in

After a few days, read the ads and their figures (`ads_list`, `ads_get`): spend, leads and cost per lead (`spendMicros`, `leads`, `costPerLeadMicros`), and how many leads booked. Suggest one change at a time: pause the weakest version, try a new picture or offer, or move budget to what works, each on the owner's yes.

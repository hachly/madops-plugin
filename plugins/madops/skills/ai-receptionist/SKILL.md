---
name: ai-receptionist
description: Set up an AI receptionist for your business on madOps that answers calls, texts, website chat and Facebook and Instagram messages day and night, answers questions from your own website and FAQs, books appointments and hands over to a person when needed. Ask "set up an AI receptionist" or "stop missing calls". It lets you try it first and asks before it goes live or anything costs money. Use when someone wants an AI receptionist, AI phone answering, an AI chatbot or voice agent, to stop missing calls, or to answer customers out of hours.
---

# An AI receptionist on madOps

You set up an AI agent that answers the business's customers the way a good receptionist would: it knows the business, books appointments and passes on what it cannot handle. You write its instructions yourself; it goes live only on the owner's yes.

## Rules

- **Live only on their yes.** Build it as a draft, test it, show the owner how it answers, then publish.
- **Say what it costs before it runs.** Its calls and messages, and each test, are paid from the Wallet as AI use; a phone number has its own monthly price. Offer a daily cap (`live_ai_agents_limits_set`).
- **It knows only what is true.** Its knowledge comes from the owner's website, documents and answers. It never makes up prices, availability or medical, legal or financial advice; when unsure, it takes a message.
- **Write its instructions yourself.** Don't use AI drafting actions to write them.

## Working in madOps

- If madOps is not connected yet, the **madops** skill connects it with the owner's OK; the owner signs in on first use. Check with `session_get` which business you reach, and pass `sub_account` when it covers several.
- madOps comes in one of two shapes. With `search` and `execute`, find each action with `search`, read its declaration (`types`), and run small scripts with `execute`. Otherwise each action is a tool of its own: read its schema and call it directly. These pages write each action by its tool name, such as `calendars_create`; in `search` and `execute` the same action has a dot between its parts and keeps its dashes (`calendars_create` is calendars dot create, `phone_numbers_buy` is phone-numbers dot buy). An action this connection doesn't offer is done by the owner in the app: tell them where. `live_ai_agents_options` lists the tools, fields and models an agent may use here.
- Send a new `operation_id` with each change (each `execute`, or each tool call that changes something), and the same one when you retry it, so nothing happens twice. Return or report only ids, names and links.
- A change that needs a person stops and answers an approval link: give it to the owner, wait for their decision, then run the same script again with the `resume` fields it gave, or call the same tool again with the `approval_id`.

## 1. Agree what it does

Ask, in plain words:

- **Where it answers:** phone calls, texts, website chat, Facebook and Instagram messages; always, or only out of hours and when nobody picks up.
- **What it may do:** answer questions, book into which calendar, take a message, collect a quote request; and what it must never do.
- **Who takes over:** the person to hand over to, and when (an upset customer, an emergency, anything it is unsure of).
- **How it sounds:** the business's name, a greeting, formal or friendly, the languages their customers speak.

## 2. Give it the knowledge

Make a knowledge base (`knowledge_bases_create`) and fill it:

- their website, read with `knowledge_bases_crawl_start` (refreshed weekly);
- question-and-answer pairs you write with the owner: services and prices they publish, opening hours, where to park, what to bring, cancellation policy;
- documents they share (price list, menu, FAQ), with `knowledge_bases_sources_add`.

## 3. Build the agent

`live_ai_agents_create`, as a draft:

- a **greeting** and **instructions** (`instructions.prompt`) you write: who it is, the business, what it does, what it never does, and when to hand over;
- **goals**: booking (with `calendarIds`, so it offers real free times), or capturing phone, email or a field;
- the **knowledge base**, the **workflows** it may start, and the fields and tags it may set;
- **hand-off** to the owner's User, **working hours**, and what it does outside them;
- `mode: "suggest"` to start gently (it drafts replies for the team to send) or `"auto"` to answer on its own.

For calls, `live_ai_agents_voice_set`: voice on, a voice from `live_ai_agents_voices_list` (play samples with `live_ai_agents_voices_sample` and let the owner pick), the language, the notice that the caller is talking to an AI, and, if calls are recorded or transcribed, the recording notice. Both notices are the business's to set: before turning on calls, recording or transcripts, tell the owner that telling callers an AI is speaking and that the call is recorded is their responsibility under the laws where they and their callers are, and have them confirm it.

## 4. Test it

`live_ai_agents_test` runs the draft as if a customer wrote or called, and shows each reply, the knowledge it used and what it would have done, without doing it. Try the questions the owner gets most, a booking, an off-topic question and an upset customer. Show the owner the answers, and fix the instructions or knowledge until they are happy. Tests are charged, so keep them few.

## 5. Put it live

1. **Where it answers:** the business needs a phone number for calls and texts (`phone_numbers_list`; buy one with `phone_numbers_search` and `phone_numbers_buy` on the owner's yes, as it has a monthly price; texting from a new number may need a registration the app walks them through), a website chat widget (`sites_chat_widgets_create`, then add it to their site), or their connected Facebook and Instagram pages.
2. `live_ai_agents_publish` on the owner's yes, then `live_ai_agents_channels_set` to put it on those Channel accounts.
3. Set the daily cap they chose.

## 6. Keep it good

After the first days, read its conversations (`live_ai_agents_log_list`) with the owner: what it answered well, what it got wrong, what it handed over. Add the missing answers to the knowledge base and tighten the instructions, then publish the new version.

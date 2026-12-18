# Connecting madOps

When madOps was added as a plugin (in Claude, Claude Code or ChatGPT), the connection comes with it. Anywhere else, or if it is missing, the **madops** skill connects it with the owner's OK. The first time a madOps tool is used, the owner signs in:

1. They enter their workspace address: the address of the app they sign in to (an agency's own address works too).
2. They sign in there with their own madOps sign-in.
3. They choose **which business** (Sub-account) you may work in, **what you may do** (read and draft only, or full access; building needs full access) and **a spending cap**, which you can suggest keeping small, since setup itself costs nothing.

If the connector is not signed in yet, the owner connects madOps where their assistant keeps its apps or connectors.

## Check it

Before anything else, read the session, naming the actions you expect to use. With `execute`:

```js
async () => {
  const s = await madOps.session.get({ tools: ["pipelines.create", "calendars.create", "workflows.create", "sites.files.write"] });
  return { me: s.user, business: s.subAccounts, access: s.grant?.access, may: s.may };
}
```

Without `execute`, call `session_get` with the same `tools` input. `business` lists the Sub-accounts you reach, `access` says full or read and draft, and `may` lists which of the named actions you may call. If it covers several businesses, ask which one, and pass `sub_account` (its id or exact name) on every `execute`. Keep the `id` in `me`: it is the owner's User id, for Calendars and Tasks. If you can't change things, or a change answers `forbidden`, say so plainly and ask the owner to connect again with full access; don't try another way round.

## The two shapes

madOps answers either with two tools, `search` and `execute`:


- `search` runs your function over the catalogue of actions this connection may call. Each entry has its name, how a script calls it (`madOps.calendars.create`), what it does, whether it reads or writes, whether a person may have to approve it, and its TypeScript declaration (`types`).
- `execute` runs an async function against the `madOps` client and answers only what it returns.

or with each action as a tool of its own (`contacts_create`, `sites_files_write`). The flow is the same; only the calls look different. An action not offered as a tool on this connection is done by the owner in the app.

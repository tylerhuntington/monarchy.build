# Personalize your emperor

How long should a release approval last? Set the window once in your private profile. A project can shorten the window for its seats.

## Choose a starting point

Open `examples/preferences.json` in the Monarchy toolkit checkout. This example starts with the standard preset and gives consent a 43-minute lifetime. It also sets a shared time zone and gives workers a note about units.

```json
{
  "version": 1,
  "settings": {
    "voice.zone": "Asia/Tokyo",
    "orders.notes.worker": "Include the unit beside each measurement.",
    "policy.preset": "standard",
    "policy.production.validity_minutes": 43
  }
}
```

From the toolkit checkout, validate the file and inspect the effective approval window.

```sh
python3 bin/monarchy.py check --preferences examples/preferences.json
python3 -m monarchy config explain policy.production.validity_minutes --owner examples/preferences.json
```

Look for `"valid": true` in the first result. The second reports `43`. In `effective_sources`, the layer is `owner` and the kind is `explicit`. The standard preset supplies 90 minutes when you omit the override. You can also start from `cautious` or `ship-fast` and change individual settings.

## Tighten a project requirement

For a state-free preview, save the following JSON as `project-preview.json` in a scratch directory. From the toolkit checkout, set `PROJECT_PREVIEW` to that file’s path.

```json
{
  "project.repository": "example/greenhouse",
  "policy.production.validity_minutes": 12
}
```

```sh
python3 -m monarchy config explain policy.production.validity_minutes \
  --owner examples/preferences.json --project "${PROJECT_PREVIEW:?}"
```

The effective window is now 12 minutes. The output lists the inputs it considered. In `effective_sources`, the `project` layer supplies the 12-minute window. If a later override asks for a longer window, the project’s shorter window still applies unless the owner authorized that change. Spending caps work the same way. Required evidence accumulates across layers.

For risk settings, Monarchy applies defaults first, then owner settings, project settings and overrides. A stored override applies across sessions, either to the whole royalty or to a named project. To loosen an unlocked requirement, the approved owner profile must name the repository, receiving layer, key and exact change. An owner lock rules out exceptions for that key. See the [risk settings and exception example](../docs/configuration.md#draft-risk-preferences).

## See what each role receives

From the same checkout, render the worker and Queen orders.

```sh
python3 -m monarchy orders worker --owner examples/preferences.json
python3 -m monarchy orders queen --owner examples/preferences.json
```

Both outputs contain the time zone. Only the worker’s `text` contains the sentence about units. Use `orders.notes.queen` for the Queen’s own note. Use `orders.notes.emissary` for the Emissary and preview it with `orders emissary`. Omit `--owner` to see the built-in orders for any role. These previews leave your running agents alone.

## Use the profile with your fleet

Copy the example into your private settings repository as `.monarchy/preferences.json`, edit its values, and commit it there. Follow the [founding and pinning steps](../docs/configuration.md#found-and-pin) to review the role profiles and time zone and approve the exact file revision. Keep the preview output private too.

At bring-up, the Queen and Emissary read their orders from the approved state. Registering a task binds its role’s orders to its brief. A worker receives those orders on dispatch. To change the profile later, review and pin the new revision before registering work against it. Permission to spend, publish, or act on someone’s behalf still comes from the applicable approval.

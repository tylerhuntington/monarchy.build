# Personalize your emperor

Set Your Royal Preferences

Give each role a standing preference once. For example, the Queen can use your time zone while a 00-Agent adds units to measurements in its reports. Both preferences belong in one private file.

## Try a private profile

From the Monarchy toolkit checkout, open `examples/preferences.json`. This versioned file sets a time zone for every role and a note for workers.

```json
{
  "version": 1,
  "settings": {
    "voice.zone": "Asia/Tokyo",
    "orders.notes.worker": "Include the unit beside each measurement."
  }
}
```

From the toolkit checkout, check the file, then compare the built-in time zone with the configured value.

```sh
python3 bin/monarchy.py check --preferences examples/preferences.json
python3 -m monarchy config show voice.zone
python3 -m monarchy config show voice.zone --owner examples/preferences.json
```

The check returns `"valid": true`. In the first preview, `voice.zone` has value `null` and layer `defaults`. The second shows `Asia/Tokyo` and layer `owner`. Settings you leave out keep their defaults. Limits and safety lists have their own merge rules.

## See what each role receives

From the same checkout, render the worker and Queen orders.

```sh
python3 -m monarchy orders worker --owner examples/preferences.json
python3 -m monarchy orders queen --owner examples/preferences.json
```

Both outputs contain the time zone. Only the worker’s `text` contains the sentence about units. Use `orders.notes.queen` for the Queen’s own note. The Emissary’s note uses the stored key `orders.notes.secretary`; preview it with `orders emissary`. Omit `--owner` to see the built-in orders for any role. These previews leave your running agents alone.

## Use the profile with your fleet

Copy the example into your private settings repository as `.monarchy/preferences.json`, edit its values, and commit it there. Follow the [founding and pinning steps](../docs/configuration.md#found-and-pin) to review the role profiles and time zone and approve the exact file revision. Keep the preview output private too.

At bring-up, the Queen and Emissary read their orders from the approved state. Registering a task binds its role’s orders to its brief. A worker receives those orders on dispatch. To change the profile later, review and pin the new revision before registering work against it. Permission to spend, publish, or act on someone’s behalf still comes from the applicable approval.

# Personalize your emperor

Set Your Royal Preferences

Give each role a standing preference once. For example, the Queen can use your time zone while a 00-Agent adds units to measurements in its reports. Both preferences belong in one private file.

## Try a private profile

Start in the Monarchy **toolkit** checkout with Python 3.9 or later. For this example, create a sibling directory named `settings` and save the following JSON as `../settings/owner.json`. Keep the file outside public projects.

```json
{
  "voice.zone": "Asia/Tokyo",
  "orders.notes.worker": "Include the unit beside each measurement."
}
```

From the toolkit checkout, validate the file and compare the default time zone with your proposed value.

```sh
python3 -m monarchy config check ../settings/owner.json --layer owner
python3 -m monarchy config show voice.zone
python3 -m monarchy config show voice.zone --owner ../settings/owner.json
```

The check returns `"valid": true`. In the first preview, `voice.zone` has value `null` and layer `defaults`. The second shows `Asia/Tokyo` and layer `owner`. Settings you leave out keep their defaults. Limits and safety lists have their own merge rules.

## See what each role receives

From the same checkout, render the worker and Queen orders.

```sh
python3 -m monarchy orders worker --owner ../settings/owner.json
python3 -m monarchy orders queen --owner ../settings/owner.json
```

Both outputs contain the time zone. Only the worker’s `text` contains the sentence about units. Use `orders.notes.queen` for the Queen’s own note. The Emissary’s note uses the stored key `orders.notes.secretary`; preview it with `orders emissary`. Omit `--owner` to see the built-in orders for any role. These previews leave your running agents alone.

## Use the profile with your fleet

Commit `owner.json` in your private settings repository. Follow the [founding and pinning steps](../docs/configuration.md#found-and-pin) to review the role profiles and time zone and approve the exact file revision. Keep the preview output private too.

At bring-up, the Queen and Emissary read their orders from the approved state. Registering a task binds its role’s orders to its brief. A worker receives those orders on dispatch. To change the profile later, review and pin the new revision before registering work against it. Permission to spend, publish, or act on someone’s behalf still comes from the applicable approval.

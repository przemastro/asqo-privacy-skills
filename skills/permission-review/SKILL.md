---
name: permission-review
version: 0.1.0
description: Compare application permissions with declared needs
---
# Compare application permissions with declared needs

Provide anonymous app and feature labels plus granted and required permissions. The report flags permissions that the feature does not require. It leaves access unchanged.

## Local processing

Use only approved, anonymized input. Omit personal details, credentials, device identifiers, and raw logs. The skill returns text without connecting to a network, storing data, or accessing devices.

## Synthetic example

```json
{
  "apps": [
    {
      "name": "Demo",
      "feature": "Voice call",
      "granted": [
        "microphone",
        "location"
      ],
      "required": [
        "microphone"
      ]
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory. From the repository root, run `node pilot.mjs permission-review` for the synthetic example. To use an approved, sanitized input file, run `node pilot.mjs permission-review input.json`.

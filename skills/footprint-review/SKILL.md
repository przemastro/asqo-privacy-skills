---
name: footprint-review
version: 0.1.0
description: Review the visibility of fields on approved profiles
---
# Review the visibility of fields on approved profiles

Use anonymous profile labels and field names. Never include field values. Compare each declared visibility with the intended audience. The report lists each field by position and suggests a review step.

## Local processing

Use only approved, anonymized input. Omit personal details, credentials, device identifiers, and raw logs. The skill returns text without connecting to a network, storing data, or accessing devices.

## Synthetic example

```json
{
  "own": true,
  "fields": [
    {
      "profile": "Forum",
      "field": "email",
      "visibility": "public"
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory. From the repository root, run `node pilot.mjs footprint-review` for the synthetic example. To use an approved, sanitized input file, run `node pilot.mjs footprint-review input.json`.

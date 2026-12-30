---
name: footprint-cleanup
version: 0.1.0
description: Draft proposed changes to public visibility for review.
---
# footprint-cleanup

Draft proposed changes to public visibility for review. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Prepare private drafts for manual review. Each alias describes one publication. An authorized source can supply a follow-up status in recheck using hidden, visible, error, or pending. The skill cannot visit sites, send requests, or change visibility.

## Synthetic example

```json
{
  "own": true,
  "checkedAt": "2026-12-29",
  "findings": [
    {
      "id": "r1",
      "source": "example.org",
      "kind": "public",
      "confidence": "high",
      "isNew": true,
      "urgent": false,
      "intended": false
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.

---
name: privacy-report
version: 0.1.0
description: Summarize masked privacy findings and priorities.
---
# privacy-report

Summarize masked privacy findings and priorities. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Group findings using a shared anonymous incident ID. Provide only approved public service domains without subdomains, paths, or parameters. Use low, medium, or high confidence. The provider determines novelty and urgency. The report flags urgent items for a separate notification service.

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
    },
    {
      "id": "r2",
      "source": "example.net",
      "kind": "breach",
      "confidence": "high",
      "isNew": true,
      "urgent": true,
      "intended": false
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.

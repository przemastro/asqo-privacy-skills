---
name: public-footprint-monitor
version: 0.1.0
description: Compare authorized public visibility reports.
---
# public-footprint-monitor

Compare authorized public visibility reports. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Compare two snapshots from approved public sources. The authorized provider supplies stable anonymous result and subject aliases. A name match needs verification. An identifier match refers to an approved identifier. Use ok, partial, or error for the source status. Omit names, addresses, identifiers from real accounts, and raw search results.

## Synthetic example

```json
{
  "own": true,
  "checkedAt": "2026-12-29",
  "approved": [
    "p1"
  ],
  "status": "ok",
  "previous": [
    {
      "id": "r1",
      "subject": "p1",
      "visibility": "private"
    }
  ],
  "results": [
    {
      "id": "r1",
      "subject": "p1",
      "match": "identifier",
      "visibility": "public",
      "intended": false
    },
    {
      "id": "r2",
      "subject": "p1",
      "match": "name",
      "visibility": "public",
      "intended": true
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.

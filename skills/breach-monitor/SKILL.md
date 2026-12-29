---
name: breach-monitor
version: 0.1.0
description: Review authorized breach notifications using subject aliases.
---
# breach-monitor

Review authorized breach notifications using subject aliases. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Summarize notifications from approved services. Use random aliases for accounts and incidents and a public service domain for each source. Account numbers follow the approved list. Use email, phone, name, address, password, or other as category labels only. Omit all actual values. Set status to ok, partial, or error. Use null for an unknown date. The skill processes supplied records offline.

## Synthetic example

```json
{
  "own": true,
  "checkedAt": "2026-12-29",
  "approved": [
    "p1"
  ],
  "checks": [
    {
      "subject": "p1",
      "source": "example.org",
      "status": "ok",
      "breaches": [
        {
          "id": "b1",
          "date": "2026-10-12",
          "categories": [
            "email",
            "phone"
          ]
        }
      ]
    },
    {
      "subject": "p1",
      "source": "example.net",
      "status": "error",
      "breaches": []
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.

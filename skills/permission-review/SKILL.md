---
name: permission-review
version: 0.1.0
description: Porównanie przyznanych dostępów z zadeklarowaną potrzebą
---
# permission-review

## Wejście

Lista nadanych uprawnień i funkcji aplikacji.

## Zadanie

Wskaż dostępy wymagające ręcznej oceny.

## Wynik

Lista kontrolna bez modyfikacji urządzenia.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Porównanie przyznanych dostępów z zadeklarowaną potrzebą. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "apps": [
    {
      "name": "Demo",
      "feature": "Rozmowa",
      "granted": [
        "mikrofon",
        "lokalizacja"
      ],
      "required": [
        "mikrofon"
      ]
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs permission-review`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs permission-review dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.

---
name: footprint-review
version: 0.1.0
description: Przegląd widoczności pól na własnych profilach bez podawania ich wartości
---
# footprint-review

## Wejście

Własne profile wskazane przez użytkownika.

## Zadanie

Oceń zadeklarowaną widoczność danych.

## Wynik

Propozycje działań bez publikowania lub usuwania.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Przegląd widoczności pól na własnych profilach bez podawania ich wartości. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "own": true,
  "fields": [
    {
      "profile": "Forum",
      "field": "e-mail",
      "visibility": "public"
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs footprint-review`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs footprint-review dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.

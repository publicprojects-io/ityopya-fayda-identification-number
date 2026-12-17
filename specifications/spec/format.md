---
title: "Format: Fayda Identification Number (FIN) (Ethiopia)"
identifier: ityopya-fayda-identification-number
version: 0.1.0
status: accepted
---

# Format: Fayda Identification Number (FIN) (Ethiopia)

## Written format

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

## Rules in brief

Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.

The rules are defined exactly, and in order, in [algorithm.md](algorithm.md).

## Normalization

`compact(value)` returns the form that is validated and stored.

The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.

Precisely: every space (U+0020), full stop `.`, hyphen-minus `-` and solidus `/` is removed, wherever it appears; every other character, including other whitespace, letters of any case and non-ASCII characters, is kept in order. See [`strip_separators`](algorithm.md#strip_separators).

`compact` is total (it returns for every string and never fails) and idempotent
(`compact(compact(x)) == compact(x)`). It decides nothing: whether the value is acceptable is
decided by `validate`, which reads `compact(value)`.

| Example | Input | `compact(input)` |
|---|---|---|
| [CV-1](test-vectors.md#cv-1) | `1234 5678 9012` | `123456789012` |

## Example

`1234 5678 9012` is valid; its compact form is `123456789012`.

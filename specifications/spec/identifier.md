---
title: "Identifier: Fayda Identification Number (FIN) (Ethiopia)"
identifier: ityopya-fayda-identification-number
version: 0.1.0
status: accepted
---

# Identifier: Fayda Identification Number (FIN) (Ethiopia)

| | |
|---|---|
| Country | Ethiopia |
| Country (native) | ኢትዮጵያ (Ītyōṗṗyā) |
| ISO 3166 code | `ET` |
| Identifier | Fayda Identification Number (FIN) |
| Native name | Fayda Identification Number (FIN) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length` |

## Description

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

## Where it is found

Sent by SMS when registration is complete, printed on the Fayda card, and asked for by banks and telecoms.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)
- Lily Design System `ityopya-fayda-identification-number-input` and `ityopya-fayda-identification-number-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`ityopya-fayda-identification-number`](https://github.com/publicprojects-io/ityopya-fayda-identification-number/tree/main/implementations/rust).

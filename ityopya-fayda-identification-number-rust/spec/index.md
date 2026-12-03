# Spec: Fayda Identification Number (FIN) (Ethiopia)

- **Crate**: `ityopya-fayda-identification-number`
- **Module**: [`src/lib.rs`](../src/lib.rs)
- **Status**: implemented
- **Rules source**: Lily Design System `ityopya-fayda-identification-number` components and validator; [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)

This file is the contract for the crate and the source of truth. Where the code, the rustdoc,
the README or the tests disagree with it, this file wins: fix the other file, or change this
spec on purpose and bring the others into line in the same change.

## Identifier

| | |
|---|---|
| Country | Ethiopia (ኢትዮጵያ (Ītyōṗṗyā)) |
| ISO 3166 code | `ET` |
| Identifier | Fayda Identification Number (FIN) |
| Native name | Fayda Identification Number (FIN) |
| Check digit | none published |

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

Where a person finds it: Sent by SMS when registration is complete, printed on the Fayda card, and asked for by banks and telecoms.

## Format

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

## Normalization

### `compact(value: &str) -> String`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total: returns for every input and never panics.
- Idempotent: `compact(&compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `1234 5678 9012` | `123456789012` |

## Contract

### `validate(value: &str) -> Result<(), Error>`

- Validates `compact(value)`; therefore `validate(x) == validate(&compact(x))`.
- Rules: Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.
- The rules are tried in this order and the first broken is returned:

1. `Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `Length`: too few or too many characters once separators are removed.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `Ok(())` means well formed, not issued.

### `is_valid(value: &str) -> bool`

- `is_valid(x) == validate(x).is_ok()`.

### `ItyopyaFaydaIdentificationNumber`

- `ItyopyaFaydaIdentificationNumber::parse(x)` is `Err(e)` iff `validate(x) == Err(e)`, and otherwise holds `compact(x)`.
- `FromStr` and `TryFrom<&str>` behave exactly as `parse`.
- `as_str`, `into_string`, `Display` and `AsRef<str>` give the compact form.
- `Eq`, `Ord` and `Hash` compare the compact form.

### `Error`

| Variant | Display text | Reachable in this crate |
|---|---|---|
| `Characters` | `characters that cannot appear in this identifier` | yes |
| `Length` | `the wrong number of characters` | yes |
| `Checksum` | `the check digit or check letter does not match` | no |
| `Date` | `an embedded date that is not a real calendar date` | no |
| `Structure` | `a structural rule of the scheme is broken` | no |

An `Error` carries no part of the input.

## Worked examples

Each row is asserted by the crate's tests.

| Input | `validate` |
|---|---|
| `1234 5678 9012` | `Ok(())` |
| `12345678901` | `Err(Error::Length)` |
| `§234 5678 9012` | `Err(Error::Characters)` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no input panics, including empty strings, multi-byte characters at any position and
  strings of any length.
- No `unsafe`, no dependencies, no code shared with other crates.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file;
2. the code in `src/lib.rs`;
3. the rustdoc and the README;
4. the tests, including the worked examples table above.

## References

- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)
- Lily Design System `ityopya-fayda-identification-number-input` and `ityopya-fayda-identification-number-view` component documentation.

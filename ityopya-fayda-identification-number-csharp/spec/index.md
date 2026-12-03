# Spec: Fayda Identification Number (FIN) (Ethiopia) — C#

- **Package**: `PublicProjects.ItyopyaFaydaIdentificationNumber`
- **Source**: [`src/PublicProjects.ItyopyaFaydaIdentificationNumber/ItyopyaFaydaIdentificationNumber.cs`](../src/PublicProjects.ItyopyaFaydaIdentificationNumber/ItyopyaFaydaIdentificationNumber.cs)
- **Status**: implemented
- **Twin**: the Rust crate `ityopya-fayda-identification-number`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `ityopya-fayda-identification-number` components and validator; [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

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

### `ItyopyaFaydaIdentificationNumber.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `1234 5678 9012` | `123456789012` |

## Contract

### `ItyopyaFaydaIdentificationNumber.Validate(string value) : ItyopyaFaydaIdentificationNumberError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.
- The rules are tried in this order and the first broken is returned:

1. `ItyopyaFaydaIdentificationNumberError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `ItyopyaFaydaIdentificationNumberError.Length`: too few or too many characters once separators are removed.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `ItyopyaFaydaIdentificationNumberError.K`).

- `ItyopyaFaydaIdentificationNumber.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `ItyopyaFaydaIdentificationNumber.Parse(x)` throws `ItyopyaFaydaIdentificationNumberException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `ItyopyaFaydaIdentificationNumber.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `ItyopyaFaydaIdentificationNumberError.Characters` | `characters that cannot appear in this identifier` | yes |
| `ItyopyaFaydaIdentificationNumberError.Length` | `the wrong number of characters` | yes |
| `ItyopyaFaydaIdentificationNumberError.Checksum` | `the check digit or check letter does not match` | no |
| `ItyopyaFaydaIdentificationNumberError.Date` | `an embedded date that is not a real calendar date` | no |
| `ItyopyaFaydaIdentificationNumberError.Structure` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `1234 5678 9012` | `null` |
| `12345678901` | `ItyopyaFaydaIdentificationNumberError.Length` |
| `§234 5678 9012` | `ItyopyaFaydaIdentificationNumberError.Characters` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/PublicProjects.ItyopyaFaydaIdentificationNumber/ItyopyaFaydaIdentificationNumber.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)
- Lily Design System `ityopya-fayda-identification-number-input` and `ityopya-fayda-identification-number-view` component documentation.

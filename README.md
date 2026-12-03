# Fayda Identification Number (FIN) (Ethiopia)

Validate the **Fayda Identification Number (FIN)** of **Ethiopia** — Fayda Identification Number (FIN) (ኢትዮጵያ (Ītyōṗṗyā)) across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Ethiopia (ኢትዮጵያ (Ītyōṗṗyā)), ISO 3166 code `ET` |
| Identifier | Fayda Identification Number (FIN) |
| Native name | Fayda Identification Number (FIN) |
| Example | `1234 5678 9012` (compact form `123456789012`) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length` |

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

**Where to find it:** Sent by SMS when registration is complete, printed on the Fayda card, and asked for by banks and telecoms.

## Format and validation rules

**Format:** Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

**Rules:** Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/ityopya-fayda-identification-number-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/ityopya-fayda-identification-number-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/ityopya-fayda-identification-number-with-specifications/test-vectors.json)
- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`ityopya-fayda-identification-number-c`](ityopya-fayda-identification-number-c/) | [README](ityopya-fayda-identification-number-c/README.md) | [spec](ityopya-fayda-identification-number-c/spec/index.md) |
| C++ | [`ityopya-fayda-identification-number-cpp`](ityopya-fayda-identification-number-cpp/) | [README](ityopya-fayda-identification-number-cpp/README.md) | [spec](ityopya-fayda-identification-number-cpp/spec/index.md) |
| C# | [`ityopya-fayda-identification-number-csharp`](ityopya-fayda-identification-number-csharp/) | [README](ityopya-fayda-identification-number-csharp/README.md) | [spec](ityopya-fayda-identification-number-csharp/spec/index.md) |
| Elixir | [`ityopya-fayda-identification-number-elixir`](ityopya-fayda-identification-number-elixir/) | [README](ityopya-fayda-identification-number-elixir/README.md) | [spec](ityopya-fayda-identification-number-elixir/spec/index.md) |
| Go | [`ityopya-fayda-identification-number-go`](ityopya-fayda-identification-number-go/) | [README](ityopya-fayda-identification-number-go/README.md) | [spec](ityopya-fayda-identification-number-go/spec/index.md) |
| Java | [`ityopya-fayda-identification-number-java`](ityopya-fayda-identification-number-java/) | [README](ityopya-fayda-identification-number-java/README.md) | [spec](ityopya-fayda-identification-number-java/spec/index.md) |
| JavaScript | [`ityopya-fayda-identification-number-javascript`](ityopya-fayda-identification-number-javascript/) | [README](ityopya-fayda-identification-number-javascript/README.md) | [spec](ityopya-fayda-identification-number-javascript/spec/index.md) |
| Kotlin | [`ityopya-fayda-identification-number-kotlin`](ityopya-fayda-identification-number-kotlin/) | [README](ityopya-fayda-identification-number-kotlin/README.md) | [spec](ityopya-fayda-identification-number-kotlin/spec/index.md) |
| PHP | [`ityopya-fayda-identification-number-php`](ityopya-fayda-identification-number-php/) | [README](ityopya-fayda-identification-number-php/README.md) | [spec](ityopya-fayda-identification-number-php/spec/index.md) |
| Python | [`ityopya-fayda-identification-number-python`](ityopya-fayda-identification-number-python/) | [README](ityopya-fayda-identification-number-python/README.md) | [spec](ityopya-fayda-identification-number-python/spec/index.md) |
| Ruby | [`ityopya-fayda-identification-number-ruby`](ityopya-fayda-identification-number-ruby/) | [README](ityopya-fayda-identification-number-ruby/README.md) | [spec](ityopya-fayda-identification-number-ruby/spec/index.md) |
| Rust | [`ityopya-fayda-identification-number-rust`](ityopya-fayda-identification-number-rust/) | [README](ityopya-fayda-identification-number-rust/README.md) | [spec](ityopya-fayda-identification-number-rust/spec/index.md) |
| Swift | [`ityopya-fayda-identification-number-swift`](ityopya-fayda-identification-number-swift/) | [README](ityopya-fayda-identification-number-swift/README.md) | [spec](ityopya-fayda-identification-number-swift/spec/index.md) |
| TypeScript | [`ityopya-fayda-identification-number-typescript`](ityopya-fayda-identification-number-typescript/) | [README](ityopya-fayda-identification-number-typescript/README.md) | [spec](ityopya-fayda-identification-number-typescript/spec/index.md) |
| Zig | [`ityopya-fayda-identification-number-zig`](ityopya-fayda-identification-number-zig/) | [README](ityopya-fayda-identification-number-zig/README.md) | [spec](ityopya-fayda-identification-number-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).

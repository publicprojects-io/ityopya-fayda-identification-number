# ityopya-fayda-identification-number-with-php

Validate the **Fayda Identification Number (FIN)** of **Ethiopia** — Fayda Identification Number (FIN) (ኢትዮጵያ (Ītyōṗṗyā)) — in PHP.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The PHP twin of the Rust crate [`ityopya-fayda-identification-number`](https://github.com/publicprojects-io/ityopya-fayda-identification-number/tree/main/implementations/rust): same rules, same results.

## Introduction

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

**Where to find it:** Sent by SMS when registration is complete, printed on the Fayda card, and asked for by banks and telecoms.

| | |
|---|---|
| Country | Ethiopia (ኢትዮጵያ (Ītyōṗṗyā)), ISO 3166 code `ET` |
| Identifier | Fayda Identification Number (FIN) |
| Native name | Fayda Identification Number (FIN) |
| Check digit | none published; format rules only |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
composer require publicprojects/ityopya-fayda-identification-number-with-php
```

The package needs PHP 8.1 or later and no extension beyond the core. Its namespace is `PublicProjects\ItyopyaFaydaIdentificationNumber`, so it can be used alongside the other identifier packages of this family.

## Quick start

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;

// A well-formed value passes.
ItyopyaFaydaIdentificationNumber::validate('1234 5678 9012'); // null
ItyopyaFaydaIdentificationNumber::isValid('1234 5678 9012'); // true

// A malformed value fails with the rule it broke.
ItyopyaFaydaIdentificationNumber::validate('§234 5678 9012'); // ErrorKind::Characters
```

## Tutorial

### 1. Validate what the user typed

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;

$typed = '1234 5678 9012';
if (ItyopyaFaydaIdentificationNumber::validate($typed) === null) {
    // Accept the value.
    echo "accepted\n";
}

// Prints:
// accepted
```

### 2. Tell the user what is wrong

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;
use PublicProjects\ItyopyaFaydaIdentificationNumber\ErrorKind;

$message = fn (ErrorKind $error): string => match ($error) {
    ErrorKind::Characters => 'This number contains characters that are not allowed.',
    ErrorKind::Length => 'This number has the wrong number of characters.',
    ErrorKind::Checksum => 'This number looks mistyped: its check digit does not match.',
    ErrorKind::Date => 'The date of birth in this number is not a real date.',
    ErrorKind::Structure => 'This number does not follow the issuing rules.',
};

$error = ItyopyaFaydaIdentificationNumber::validate('§234 5678 9012');
if ($error !== null) {
    echo $message($error), "\n";
}

// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;

$id = ItyopyaFaydaIdentificationNumber::parse('1234 5678 9012');
echo $id, "\n";
echo 'stored ', strlen($id->value()), " characters\n";

// Prints:
// 123456789012
// stored 12 characters
```

### 4. Normalize before storing

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;

echo ItyopyaFaydaIdentificationNumber::compact('1234 5678 9012'), "\n";

// Prints:
// 123456789012
```

### 5. Check many values at once

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;

$inputs = ['1234 5678 9012', '§234 5678 9012', ''];
$accepted = array_values(array_filter($inputs, ItyopyaFaydaIdentificationNumber::isValid(...)));
$problems = count($inputs) - count($accepted);
echo count($accepted), ' ', $problems, "\n";

// Prints:
// 1 2
```

### 6. Catch an invalid value

```php
use PublicProjects\ItyopyaFaydaIdentificationNumber\ItyopyaFaydaIdentificationNumber;
use PublicProjects\ItyopyaFaydaIdentificationNumber\IdentifierException;

try {
    ItyopyaFaydaIdentificationNumber::parse('§234 5678 9012');
} catch (IdentifierException $e) {
    echo $e->kind()->name, "\n";
    echo $e->getMessage(), "\n";
}
echo ItyopyaFaydaIdentificationNumber::tryParse('§234 5678 9012') === null ? 'null' : 'parsed', "\n";

// Prints:
// Characters
// characters that cannot appear in this identifier
// null
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234 5678 9012` | `null` |
| `12345678901` | `ErrorKind::Length` |
| `§234 5678 9012` | `ErrorKind::Characters` |

## Format

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

## Validation rules

Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind::Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234 5678 9012` |
| `ErrorKind::Length` | too few or too many characters once separators are removed | `12345678901` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `ItyopyaFaydaIdentificationNumber::validate(string $value): ?ErrorKind` | Check a value; on failure, name the rule it broke. |
| `ItyopyaFaydaIdentificationNumber::isValid(string $value): bool` | Check a value when only yes or no matters. |
| `ItyopyaFaydaIdentificationNumber::compact(string $value): string` | The normalized form that is validated and stored. |
| `ItyopyaFaydaIdentificationNumber` | A validated value: `parse` (throws), `tryParse` (returns `null`), `value`, `__toString`, `equals`, `jsonSerialize`. |
| `ErrorKind` | A string-backed enum: `Characters`, `Length`, `Checksum`, `Date`, `Structure`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `InvalidArgumentException`. |

Every method takes a `string` under `declare(strict_types=1)`; a non-string is a `TypeError`, not invalid data. Full documentation is in the PHPDoc comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the PHPDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `declare(strict_types=1)` in every file; checked by PHPStan at its highest level; the class is final and immutable.
- **Bytes, like Rust.** PHP strings are bytes, as Rust's are, so the validator reads them byte by byte with ASCII-only tests; no `mbstring` needed.
- **Same as Rust.** Results match the Rust crate `ityopya-fayda-identification-number` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. This scheme publishes no check-digit algorithm, so format rules are all that can be checked.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
composer install
vendor/bin/phpunit   # unit tests, worked examples and the README examples
```

## References

- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)
- [Specification](spec/index.md)
- Lily Design System `ityopya-fayda-identification-number-input` and `ityopya-fayda-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).

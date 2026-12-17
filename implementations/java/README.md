# ityopya-fayda-identification-number-with-java

Validate the **Fayda Identification Number (FIN)** of **Ethiopia** — Fayda Identification Number (FIN) (ኢትዮጵያ (Ītyōṗṗyā)) — in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`ityopya-fayda-identification-number`](https://github.com/publicprojects-io/ityopya-fayda-identification-number/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>ityopya-fayda-identification-number-with-java</artifactId>
  <version>0.1.1</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:ityopya-fayda-identification-number-with-java:0.1.1")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.ityopya_fayda_identification_number` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;

// A well-formed value passes.
ItyopyaFaydaIdentificationNumber.validate("1234 5678 9012"); // Optional.empty
ItyopyaFaydaIdentificationNumber.isValid("1234 5678 9012"); // true

// A malformed value fails with the rule it broke.
ItyopyaFaydaIdentificationNumber.validate("\u00a7234 5678 9012"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "1234 5678 9012";
if (ItyopyaFaydaIdentificationNumber.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(ItyopyaFaydaIdentificationNumber.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = ItyopyaFaydaIdentificationNumber.validate("\u00a7234 5678 9012");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

ItyopyaFaydaIdentificationNumber id = ItyopyaFaydaIdentificationNumber.parse("1234 5678 9012");
assertEquals("123456789012", id.value());
assertEquals("stored 12 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("123456789012", ItyopyaFaydaIdentificationNumber.compact("1234 5678 9012"));
```

### 5. Check many values at once

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("1234 5678 9012", "\u00a7234 5678 9012", "");
List<String> accepted = inputs.stream().filter(ItyopyaFaydaIdentificationNumber::isValid).toList();
assertEquals(List.of("1234 5678 9012"), accepted);

long problems = inputs.stream().map(ItyopyaFaydaIdentificationNumber::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.ityopya_fayda_identification_number.ItyopyaFaydaIdentificationNumber;
import io.publicprojects.ityopya_fayda_identification_number.ErrorKind;
import io.publicprojects.ityopya_fayda_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> ItyopyaFaydaIdentificationNumber.parse("\u00a7234 5678 9012"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(ItyopyaFaydaIdentificationNumber.tryParse("\u00a7234 5678 9012").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `1234 5678 9012` | `Optional.empty()` |
| `12345678901` | `Optional.of(ErrorKind.LENGTH)` |
| `§234 5678 9012` | `Optional.of(ErrorKind.CHARACTERS)` |

## Format

Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes and no check-digit algorithm is published, so only the length and digits can be checked. Do not confuse it with the six-digit Fayda alternative number used to link bank accounts.

## Validation rules

Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no check-digit algorithm is published. Not the six-digit Fayda alternative number.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§234 5678 9012` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `12345678901` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `ItyopyaFaydaIdentificationNumber.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `ItyopyaFaydaIdentificationNumber.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `ItyopyaFaydaIdentificationNumber.compact(String) : String` | The normalized form that is validated and stored. |
| `ItyopyaFaydaIdentificationNumber` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [Fayda ID](https://en.wikipedia.org/wiki/Fayda_ID)
- [Specification](spec/index.md)
- Lily Design System `ityopya-fayda-identification-number-input` and `ityopya-fayda-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).

/**
 * # Fayda Identification Number (FIN) — Ethiopia
 *
 * Validate the Fayda Identification Number (FIN) of Ethiopia (Fayda Identification Number (FIN)).
 *
 * Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes
 * and no check-digit algorithm is published, so only the length and digits can be checked. Do not
 * confuse it with the six-digit Fayda alternative number used to link bank accounts.
 *
 * **Where to find it:** Sent by SMS when registration is complete, printed on the Fayda card, and
 * asked for by banks and telecoms.
 *
 * | | |
 * |---|---|
 * | Country | Ethiopia (ኢትዮጵያ (Ītyōṗṗyā)), ISO 3166 code `ET` |
 * | Identifier | Fayda Identification Number (FIN) |
 * | Native name | Fayda Identification Number (FIN) |
 * | Check digit | none published; format rules only |
 *
 * ## Format
 *
 * Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes
 * and no check-digit algorithm is published, so only the length and digits can be checked. Do not
 * confuse it with the six-digit Fayda alternative number used to link bank accounts.
 *
 * ## Validation rules
 *
 * Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no
 * check-digit algorithm is published. Not the six-digit Fayda alternative number.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```js
 * import { validate, ItyopyaFaydaIdentificationNumber } from "@publicprojects/ityopya-fayda-identification-number-with-javascript";
 *
 * validate("1234 5678 9012"); // { valid: true }
 * ItyopyaFaydaIdentificationNumber.parse("1234 5678 9012").value; // "123456789012"
 * ```
 *
 * This package is the JavaScript twin of the Rust crate `ityopya-fayda-identification-number`: same
 * rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @module
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: never reported by this identifier.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: never reported by this identifier.
 *
 * @typedef {"Characters" | "Length" | "Checksum" | "Date" | "Structure"} ErrorKind
 */

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 *
 * @typedef {{ readonly valid: true } | { readonly valid: false; readonly error: ErrorKind }} ValidationResult
 */

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```js
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 *
 * @type {Readonly<Record<ErrorKind, string>>}
 */
export const ERROR_MESSAGES = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * Thrown by {@link ItyopyaFaydaIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```js
 * try {
 *     ItyopyaFaydaIdentificationNumber.parse("§234 5678 9012");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /**
     * @param {ErrorKind} kind - The rule the value broke.
     */
    constructor(kind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        /**
         * The rule the value broke.
         *
         * @readonly
         * @type {ErrorKind}
         */
        this.kind = kind;
    }
}

/**
 * The one valid result, shared because it carries no data.
 *
 * @type {ValidationResult}
 */
const VALID = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @param {unknown} value - The argument to check.
 * @param {string} name - The function name, for the error message.
 * @returns {string} The value, now known to be a string.
 * @throws {TypeError} when `value` is not a string.
 */
function requireString(value, name) {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a Fayda Identification Number (FIN) (Ethiopia).
 *
 * Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no
 * check-digit algorithm is published. Not the six-digit Fayda alternative number.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 *
 * @example
 * ```js
 * validate("1234 5678 9012"); // { valid: true }
 * validate("§234 5678 9012"); // { valid: false, error: "Characters" }
 * ```
 *
 * @param {string} value - The identifier as typed or stored, with or without separators.
 * @returns {ValidationResult} `{ valid: true }`, or `{ valid: false, error }` naming the first
 *   rule broken. A valid value is well formed; it is not proof that the identifier was issued.
 * @throws {TypeError} when `value` is not a string.
 */
export function validate(value) {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @example
 * ```js
 * isValid("1234 5678 9012"); // true
 * isValid(""); // false
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {boolean} Whether the identifier is well formed.
 * @throws {TypeError} when `value` is not a string.
 */
export function isValid(value) {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link ItyopyaFaydaIdentificationNumber} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @example
 * ```js
 * compact("1234 5678 9012"); // "123456789012"
 * ```
 *
 * @param {string} value - The identifier as typed or stored.
 * @returns {string} The compact form.
 * @throws {TypeError} when `value` is not a string.
 */
export function compact(value) {
    return compactUnchecked(requireString(value, "compact"));
}

/** Proves that a call to the {@link ItyopyaFaydaIdentificationNumber} constructor comes from this module. */
const CONSTRUCT = Symbol("ItyopyaFaydaIdentificationNumber");

/**
 * A Fayda Identification Number (FIN) (Ethiopia) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link ItyopyaFaydaIdentificationNumber.parse} and
 * {@link ItyopyaFaydaIdentificationNumber.tryParse}, and both validate first, so holding a `ItyopyaFaydaIdentificationNumber` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```js
 * const id = ItyopyaFaydaIdentificationNumber.parse("1234 5678 9012");
 * id.value; // "123456789012"
 * String(id); // "123456789012"
 * JSON.stringify({ id }); // "{\"id\":\"123456789012\"}"
 * ```
 */
export class ItyopyaFaydaIdentificationNumber {
    /** @type {string} */
    #value;

    /**
     * Private: use {@link ItyopyaFaydaIdentificationNumber.parse} or {@link ItyopyaFaydaIdentificationNumber.tryParse}.
     *
     * @private
     * @param {symbol} token - The module's private construction token.
     * @param {string} value - The compact form of a valid identifier.
     * @throws {TypeError} when called from outside this module.
     */
    constructor(token, value) {
        if (token !== CONSTRUCT) {
            throw new TypeError("ItyopyaFaydaIdentificationNumber: use ItyopyaFaydaIdentificationNumber.parse or ItyopyaFaydaIdentificationNumber.tryParse");
        }
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @example
     * ```js
     * ItyopyaFaydaIdentificationNumber.parse("1234 5678 9012").value; // "123456789012"
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {ItyopyaFaydaIdentificationNumber} The validated identifier.
     * @throws {IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws {TypeError} when `value` is not a string.
     */
    static parse(value) {
        const normalized = compactUnchecked(requireString(value, "ItyopyaFaydaIdentificationNumber.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new ItyopyaFaydaIdentificationNumber(CONSTRUCT, normalized);
    }

    /**
     * Like {@link ItyopyaFaydaIdentificationNumber.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @example
     * ```js
     * ItyopyaFaydaIdentificationNumber.tryParse("§234 5678 9012"); // undefined
     * ```
     *
     * @param {string} value - The identifier as typed or stored.
     * @returns {ItyopyaFaydaIdentificationNumber | undefined} The validated identifier, or `undefined` when it is invalid.
     * @throws {TypeError} when `value` is not a string.
     */
    static tryParse(value) {
        const normalized = compactUnchecked(requireString(value, "ItyopyaFaydaIdentificationNumber.tryParse"));
        return validateCompact(normalized) === null ? new ItyopyaFaydaIdentificationNumber(CONSTRUCT, normalized) : undefined;
    }

    /**
     * The identifier in its {@link compact} form.
     *
     * @returns {string}
     */
    get value() {
        return this.#value;
    }

    /**
     * True when both hold the same identifier (compared in {@link compact} form).
     *
     * @param {unknown} other - The identifier to compare with.
     * @returns {boolean}
     */
    equals(other) {
        return other instanceof ItyopyaFaydaIdentificationNumber && this.#value === other.#value;
    }

    /**
     * The {@link compact} form, without separators.
     *
     * @returns {string}
     */
    toString() {
        return this.#value;
    }

    /**
     * The {@link compact} form, so `JSON.stringify` writes the identifier as a string.
     *
     * @returns {string}
     */
    toJSON() {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

/**
 * The scheme's rules, applied in order to the compact form: the first rule broken, or `null`
 * when every rule passes. Returns exactly what the Rust crate's `validate_compact` returns.
 *
 * @param {string} s
 * @returns {ErrorKind | null}
 */
function validateCompact(s) {
    // Format only: twelve digits. No check digit is applied because none is published.
    return checkDigits(s, [12]);
}

/**
 * Separators removed; see the exported `compact`.
 *
 * @param {string} value
 * @returns {string}
 */
function compactUnchecked(value) {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no dependencies.

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param {string} value
 * @returns {string}
 */
function stripSeparators(value) {
    return value.replace(/[ .\-/]/g, "");
}

/**
 * True when `s` is non-empty and every character is an ASCII digit.
 *
 * @param {string} s
 * @returns {boolean}
 */
function isDigits(s) {
    return /^[0-9]+$/.test(s);
}

/**
 * Every character a digit (else `"Characters"`), and one of the allowed lengths (else
 * `"Length"`); `null` when both hold.
 *
 * @param {string} s
 * @param {readonly number[]} lengths
 * @returns {ErrorKind | null}
 */
function checkDigits(s, lengths) {
    if (!isDigits(s)) return "Characters";
    if (!lengths.includes(s.length)) return "Length";
    return null;
}

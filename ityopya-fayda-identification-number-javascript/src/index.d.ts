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
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/** The result of {@link validate}: valid, or invalid with the first rule broken. */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. It never contains any part of the input.
 */
export declare const ERROR_MESSAGES: {
    readonly Characters: "characters that cannot appear in this identifier";
    readonly Length: "the wrong number of characters";
    readonly Checksum: "the check digit or check letter does not match";
    readonly Date: "an embedded date that is not a real calendar date";
    readonly Structure: "a structural rule of the scheme is broken";
};

/**
 * Thrown by {@link ItyopyaFaydaIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 */
export declare class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;
    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind);
}

/**
 * Validates a Fayda Identification Number (FIN) (Ethiopia): `{ valid: true }`, or
 * `{ valid: false, error }` naming the first rule broken.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("1234 5678 9012"); // { valid: true }
 * validate("§234 5678 9012"); // { valid: false, error: "Characters" }
 * ```
 */
export declare function validate(value: string): ValidationResult;

/**
 * True when {@link validate} accepts the identifier.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 */
export declare function isValid(value: string): boolean;

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("1234 5678 9012"); // "123456789012"
 * ```
 */
export declare function compact(value: string): string;

/**
 * A Fayda Identification Number (FIN) (Ethiopia) that has passed {@link validate}, held in its
 * {@link compact} form. Make one with {@link ItyopyaFaydaIdentificationNumber.parse} or {@link ItyopyaFaydaIdentificationNumber.tryParse}.
 */
export declare class ItyopyaFaydaIdentificationNumber {
    #private;
    private constructor();
    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @throws {@link IdentifierError} naming the first rule broken.
     * @throws TypeError when `value` is not a string.
     */
    static parse(value: string): ItyopyaFaydaIdentificationNumber;
    /**
     * Like {@link ItyopyaFaydaIdentificationNumber.parse}, but returns `undefined` instead of throwing for an
     * invalid value.
     *
     * @throws TypeError when `value` is not a string.
     */
    static tryParse(value: string): ItyopyaFaydaIdentificationNumber | undefined;
    /** The identifier in its {@link compact} form. */
    get value(): string;
    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean;
    /** The {@link compact} form, without separators. */
    toString(): string;
    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string;
}

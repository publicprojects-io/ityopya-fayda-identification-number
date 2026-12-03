/**
 * Validate the Fayda Identification Number (FIN) of Ethiopia (Fayda Identification Number (FIN)).
 *
 * <p>Twelve digits issued by the National ID Program (NIDP). The number encodes no personal attributes
 * and no check-digit algorithm is published, so only the length and digits can be checked. Do not
 * confuse it with the six-digit Fayda alternative number used to link bank accounts.
 *
 * <p>Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal and no
 * check-digit algorithm is published. Not the six-digit Fayda alternative number.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code ityopya-fayda-identification-number}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.ityopya_fayda_identification_number;

// ==== ityopya-fayda-identification-number
// EXAMPLE: "1234 5678 9012"
/// Twelve digits, the Fayda Identification Number (FIN). The number encodes nothing personal
/// and no check-digit algorithm is published. Not the six-digit Fayda alternative number.
fn validate_compact(s: &str) -> Result<(), E> {
    // Format only: twelve digits. No check digit is applied because none is published.
    check_digits(s, &[12])
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("12345678901"), Err(E::Length));
}

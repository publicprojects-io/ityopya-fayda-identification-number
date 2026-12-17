// ==== ityopya-fayda-identification-number
static E validate_compact(const char *s, size_t n) {
    // Format only: twelve digits. No check digit is applied because none is published.
    return check_digits(s, n, (const size_t[]){12}, 1);
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("12345678901", E_LENGTH);
}

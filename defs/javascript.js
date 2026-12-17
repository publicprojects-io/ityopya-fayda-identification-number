// ==== ityopya-fayda-identification-number
function validateCompact(s) {
    // Format only: twelve digits. No check digit is applied because none is published.
    return checkDigits(s, [12]);
}
// TESTS
test("covers worked cases", () => {
    assert.deepEqual(validate("12345678901"), { valid: false, error: "Length" });
});

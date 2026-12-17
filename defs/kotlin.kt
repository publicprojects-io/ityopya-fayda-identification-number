// ==== ityopya-fayda-identification-number
private fun validateCompact(s: String): ErrorKind? {
    // Format only: twelve digits. No check digit is applied because none is published.
    return checkDigits(s, 12)
}
// TESTS
@Test
fun coversWorkedCases() {
    expect("12345678901", ErrorKind.LENGTH)
}

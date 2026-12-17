// ==== ityopya-fayda-identification-number
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Format only: twelve digits. No check digit is applied because none is published.
    checkDigits(s, 12)
}
// TESTS
func testCoversWorkedCases() {
    expect("12345678901", .length)
}

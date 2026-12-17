// ==== ityopya-fayda-identification-number
func validateCompact(s string) ErrorKind {
	// Format only: twelve digits. No check digit is applied because none is published.
	return checkDigits(s, 12)
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "12345678901", Length)
}

// ==== ityopya-fayda-identification-number
private static E? ValidateCompact(string s)
{
    // Format only: twelve digits. No check digit is applied because none is published.
    return CheckDigits(s, 12);
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("12345678901"));
}

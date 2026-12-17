// ==== ityopya-fayda-identification-number
private static function validateCompact(string $s): ?ErrorKind
{
    // Format only: twelve digits. No check digit is applied because none is published.
    return self::checkDigits($s, [12]);
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('12345678901', ErrorKind::Length);
}

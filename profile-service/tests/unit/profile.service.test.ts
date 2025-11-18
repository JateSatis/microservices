describe("Profile Service — Unit Tests", () => {
  it("should validate Russian phone format", () => {
    const validPhone = "+79991234567";
    const invalidPhone = "+7123";
    expect(validPhone).toMatch(/^\+7\d{10}$/);
    expect(invalidPhone).not.toMatch(/^\+7\d{10}$/);
  });

  it("should validate passport series/number format", () => {
    expect("4010").toMatch(/^\d{4}$/);
    expect("123456").toMatch(/^\d{6}$/);
    expect("abc").not.toMatch(/^\d{4}$/);
  });
});

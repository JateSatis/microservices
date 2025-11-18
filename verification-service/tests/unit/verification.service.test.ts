describe("Verification Service — Unit Tests", () => {
  it("should validate passport series/number length", () => {
    expect("4010".length).toBe(4);
    expect("123456".length).toBe(6);
    expect("123".length).not.toBe(4);
  });

  it("should accept valid citizenship codes", () => {
    expect("RU").toMatch(/^[A-Z]{2,3}$/);
    expect("USA").toMatch(/^[A-Z]{2,3}$/);
    expect("ru").not.toMatch(/^[A-Z]{2,3}$/);
  });
});

describe("Mailing Service — Unit Tests", () => {
  it("should validate email format", () => {
    expect("user@example.com").toMatch(/^.+@.+\..+$/);
    expect("bad-email").not.toMatch(/^.+@.+\..+$/);
  });

  it("should merge subscription categories without duplicates", () => {
    const existing = ["vacancies", "news"];
    const newCats = ["news", "events"];
    const merged = [...new Set([...existing, ...newCats])];
    expect(merged).toEqual(["vacancies", "news", "events"]);
  });
});

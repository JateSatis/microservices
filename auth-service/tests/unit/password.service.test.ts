import {
  hashPassword,
  comparePassword,
} from "../../src/services/password.service";

describe("Password Service", () => {
  it("should hash password and verify it correctly", async () => {
    const plainPassword = "mySecret123";
    const hashed = await hashPassword(plainPassword);

    expect(hashed).not.toBe(plainPassword);
    expect(hashed).toContain("$2b$"); // bcrypt prefix

    const isValid = await comparePassword(plainPassword, hashed);
    expect(isValid).toBe(true);
  });

  it("should return false for wrong password", async () => {
    const hashed = await hashPassword("correct");
    const isValid = await comparePassword("wrong", hashed);
    expect(isValid).toBe(false);
  });
});

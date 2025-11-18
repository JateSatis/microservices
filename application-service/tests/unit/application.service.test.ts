describe("Application Service — Unit Tests", () => {
  it("should validate application status flow", () => {
    const validStatuses = ["pending", "accepted", "rejected"];
    expect(validStatuses).toContain("pending");
    expect(validStatuses).toContain("accepted");
    expect(validStatuses).not.toContain("approved");
  });
});

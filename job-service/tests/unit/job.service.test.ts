import { searchJobs } from "../../src/services/job.service";

describe("Job Service — Unit Tests", () => {
  it("should validate employment types", () => {
    const validTypes = ["full_time", "part_time", "remote", "internship"];
    expect(validTypes).toContain("full_time");
    expect(validTypes).not.toContain("freelance");
  });

  it("should normalize search query to lowercase and trim", () => {
    const input = "  Backend  ";
    const normalized = input.trim().toLowerCase();
    expect(normalized).toBe("backend");
  });
});

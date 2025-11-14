import {
  jobServiceClient,
  profileServiceClient,
  authServiceClient,
} from "../config/services";

export const validateJobOwnership = async (
  jobId: string,
  employerId: string,
  accessToken: string
): Promise<{ exists: boolean; owned: boolean }> => {
  try {
    const jobRes = await jobServiceClient.get(`/api/jobs/${jobId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const job = jobRes.data;
    return { exists: true, owned: job.employerId === employerId };
  } catch (error: any) {
    if (error.response?.status === 404) return { exists: false, owned: false };
    throw new Error("Job service unavailable");
  }
};

export const validateResumeOwnership = async (
  resumeId: string,
  candidateId: string,
  accessToken: string
): Promise<boolean> => {
  try {
    const res = await profileServiceClient.get(
      `/api/profile/resumes/${resumeId}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    return res.data.profileId && res.data.profile.userId === candidateId;
  } catch (error: any) {
    if (error.response?.status === 404) return false;
    throw new Error("Profile service unavailable");
  }
};

import { jobServiceClient, applicationServiceClient } from "../config/services";

// 1. Проверить существование вакансии
export const jobExists = async (
  jobId: string,
  token: string
): Promise<boolean> => {
  try {
    await jobServiceClient.get(`/api/jobs/${jobId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return true;
  } catch (error: any) {
    return error.response?.status === 404 ? false : Promise.reject(error);
  }
};

// 2. Проверить: оставлял ли кандидат отклик на эту вакансию (достаточно одного)
export const hasAppliedToJob = async (
  candidateId: string,
  jobId: string,
  token: string
): Promise<boolean> => {
  try {
    const res = await applicationServiceClient.get(
      `/api/applications/me?job_id=${jobId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data.length > 0;
  } catch (error: any) {
    if (error.response?.status === 404) return false;
    throw new Error("Application service unavailable");
  }
};

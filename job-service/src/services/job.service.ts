import { EmploymentType } from "src/models/Job";
import prisma from "../config/database";
import { AuthUser } from "./auth-integration.service";

export const createJob = async (
  data: {
    title: string;
    description: string;
    requirements: string[];
    salary: number;
    currency: string;
    location: string;
    employmentType: string;
  },
  employer: AuthUser
) => {
  const job = await prisma.job.create({
    data: {
      title: data.title,
      description: data.description,
      requirements: data.requirements,
      salary: data.salary,
      currency: data.currency,
      location: data.location,
      employmentType: data.employmentType,
      employerId: employer.id,
    },
    select: { id: true },
  });
  return job;
};

export const updateJob = async (
  id: string,
  data: Partial<{
    title: string;
    description: string;
    requirements: string[];
    salary: number;
    currency: string;
    location: string;
    employmentType: string;
  }>,
  employerId: string
) => {
  const job = await prisma.job.update({
    where: { id, employerId },
    data,
    select: { id: true },
  });
  return job;
};

export const deleteJob = async (id: string, employerId: string) => {
  await prisma.job.delete({
    where: { id, employerId },
  });
};

export const getJobById = async (id: string) => {
  return prisma.job.findUnique({ where: { id } });
};

export const searchJobs = async (
  query?: string,
  location?: string,
  employmentType?: string,
  salaryFrom?: number,
  salaryTo?: number,
  page: number = 1,
  limit: number = 10
) => {
  const skip = (page - 1) * limit;
  const where: any = {};

  if (query) {
    where.OR = [
      { title: { contains: query, mode: "insensitive" } },
      { description: { contains: query, mode: "insensitive" } },
    ];
  }
  if (location) where.location = { contains: location, mode: "insensitive" };
  if (employmentType) where.employmentType = employmentType;
  if (salaryFrom !== undefined) where.salary = { gte: salaryFrom };
  if (salaryTo !== undefined) {
    where.salary = { ...(where.salary || {}), lte: salaryTo };
  }

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      skip,
      take: limit,
      orderBy: { postedAt: "desc" },
      select: {
        id: true,
        title: true,
        location: true,
        salary: true,
        currency: true,
        employmentType: true,
        postedAt: true,
        // employerId: true, // ← можно раскомментировать, если захотите
      },
    }),
    prisma.job.count({ where }),
  ]);

  const results = jobs.map((job) => ({
    id: job.id,
    title: job.title,
    companyName: "Компания", // ← фиксированное значение (можно employerId)
    location: job.location,
    salaryFrom: job.salary,
    salaryTo: job.salary,
    currency: job.currency,
    employmentType: job.employmentType as EmploymentType,
    postedAt: job.postedAt.toISOString(),
  }));

  return { page, limit, total, results };
};

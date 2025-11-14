export type EmploymentType =
  | "full_time"
  | "part_time"
  | "remote"
  | "internship";

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  salary: number;
  currency: string;
  location: string;
  employmentType: EmploymentType;
  employerId: string;
  postedAt: Date;
}

export interface JobPreview {
  id: string;
  title: string;
  companyName: string; // ← из профиля работодателя (пока заглушка)
  location: string;
  salaryFrom: number;
  salaryTo: number;
  currency: string;
  employmentType: EmploymentType;
  postedAt: string; // ISO
}

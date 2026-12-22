export const STATUSES = [
  'Wishlist',
  'Applied',
  'Online Test',
  'Interview',
  'Offer',
  'Rejected',
] as const;

export type Status = (typeof STATUSES)[number];

export const SOURCES = ['LinkedIn', 'Naukri', 'Indeed', 'Company Site', 'Referral', 'Other'] as const;

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: Status;
  dateApplied: string; // yyyy-mm-dd
  location: string;
  jobLink: string;
  source: string;
  salary: string;
  followUpDate: string; // yyyy-mm-dd or ''
  contactName: string;
  contactEmail: string;
  notes: string;
}

export type NewApplication = Omit<JobApplication, 'id'>;

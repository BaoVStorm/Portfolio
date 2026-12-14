// Generated content: edit public_profile in the CV master profile, then run
// `node scripts/sync-public-profile.mjs` in cv-generator (keeps CV, LinkedIn and portfolio in sync).
import profile from '@/shared/config/publicProfile.json';

export type ExperienceData = {
  from: string;
  to: string;
  name_company: string;
  full_name: string;
  location: string;
  job: string;
  des_job: string;
};

export const experienceData: ExperienceData[] = profile.experience;

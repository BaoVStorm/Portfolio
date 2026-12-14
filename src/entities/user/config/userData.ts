// Title, headline, about, location, GPA and links come from publicProfile.json. That file is generated from the CV
// master profile (cv-generator: `node scripts/sync-public-profile.mjs`) so the portfolio, LinkedIn and every CV match.
import profile from '@/shared/config/publicProfile.json';

export const publicProfile = profile;

export const userData = {
  name: profile.name,
  job: profile.title,
  tagline: profile.tagline,
  headline: profile.headline,
  jobAnimation: [
    "job_drow1", "job_drow2", "job_drow3", "job_drow4",
    "job_drow5", "job_drow6", "job_drow7", "job_drow8",
    "job_drow9", "job_drow10", "job_drow11"
  ],
  description: profile.about[0],
  about: profile.about,
  socials: {
    facebook: "https://www.facebook.com/VStorm.TVB",
    github: profile.links.github,
    linkedin: profile.links.linkedin
  },
  birthday: "27.11.2004",
  email: "tranvubao2004@gmail.com",
  phone: "+84915014470",
  location: profile.location,
  education: profile.education,
  gpa: profile.gpa,
  // Copied here by sync-public-profile.mjs from the cv-generator "public-software-engineer" CV
  // (the old Google Drive link returned 401 to visitors).
  cvLink: `${import.meta.env.BASE_URL}cv/Tran_Vu_Bao_Software_Engineer_CV.pdf`
};

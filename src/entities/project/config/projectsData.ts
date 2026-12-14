export type ProjectData = {
  img: string;
  title: string;
  des: string;
  href?: string; // leave empty for private repos – the card then has no "view more" link
};

// Titles and one-line descriptions match the CV projects (cv-generator master-profile.json → projects).
export const projectsData: ProjectData[] = [
  {
      img: "assets/projects/bigplant_logo.png",
      title: "BigPlants - AI Plant Identification (App Store)",
      des: "Team project - identifies 100 Vietnamese plant species by camera, with an AI chatbot. I built the app, backend and AWS deploy and shipped it to the App Store; basis of 2 co-authored papers.",
      href: "https://big-plants-web-site.vercel.app/"
  },
  {
      img: "assets/projects/Astrolingo.png",
      title: "Astrolingo - TOEIC Learning Platform",
      des: "Personal project - a TOEIC learning app (Android + web admin) with practice tests, vocabulary, an AI chatbot and mini games; Node.js, Express and MongoDB backend on AWS.",
      href: "https://github.com/BaoVStorm/Astrolingo"
  },
  {
      img: "https://github.com/coconerd/iBeleaf/blob/main/public/images/favicon/plantEcommerce_padding.png?raw=true",
      title: "iBeleaf - E-commerce Website",
      des: "Team project with <i>COCONERD</i> - a plant e-commerce site with search and filters, social login and shipping, built with Laravel (PHP), MySQL and REST APIs.",
      href: "https://github.com/BaoVStorm/iBeleaf2"
  },
  {
      img:  "assets/projects/uit.png",
      title: "UITeco - University Academic Network",
      des: "Team project with <i>COCONERD</i> - a Java desktop app where UIT students, teachers and alumni share events and posts and find teammates (Java, Oracle, PL/SQL, Swing).",
      href: "https://github.com/coconerd/uiteco"
  },
  {
      img: "assets/projects/portfolio.png",
      title: "My Portfolio - Website",
      des: "Personal project - this website, built with React, TypeScript and Vite. Its profile data is generated from the same source as my CVs so every channel stays in sync.",
      href: "https://github.com/BaoVStorm/Portfolio"
  },
  {
      img: "https://raw.githubusercontent.com/BaoVStorm/King_The_Lost/refs/heads/VStorm/KingTheLost_logo_tran.png",
      title: "King The Lost - Game App",
      des: "Personal project - an action-adventure game made with Unity, where a lost king battles enemies in a dangerous forest while awaiting rescue.",
      href: "https://github.com/BaoVStorm/King_The_Lost"
  },
  {
      img: "assets/projects/recommendationVideo.png",
      title: "Recommendation Video - BigData",
      des: "Team of 2 - a video recommendation engine using ImageNet data with IDNet and PixelNet models for content analysis and user preference prediction.",
      href: "https://github.com/BaoVStorm/WebDemo_RecommendationVideo"
  },
  {
      img: "assets/projects/datamining_bg.png",
      title: "LessIsMore - DataMining",
      des: "Team project with <i>COCONERD</i> - data mining for tomato pest and disease recognition with the lightweight MobileNet model.",
      href: "" // repo coconerd/LessIsMore_Tomato is private
  },
//   {
//       img: "assets/projects/attack.png",
//       title: "Inversion Attack - Security",
//       des: "Inversion Attack is an attack technique in the field of security and machine learning, aimed at reconstructing the original data from the output or weights of an AI model.",
//       href: "https://github.com/BaoVStorm/InversionAttack"
//   }
];

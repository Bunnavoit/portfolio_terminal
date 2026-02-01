export interface Project {
  id: number;
  title: string;
  stack: string;
  description: string;
  details: string;
  link: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  tools: string[];
}

export interface Contact {
  email: string;
  github: string;
  linkedin: string;
  telegram: string;
}

export interface PortfolioData {
  about: string;
  skills: Skills;
  projects: Project[];
  contact: Contact;
}

export const portfolioData: PortfolioData = {
  about: `
 Hello! I'm Bunnavoit, a Software Engineer based in Cambodia.
I specialize in hybrid mobile app development and full-stack web solutions.
I have a passion for creating innovative digital experiences, from
cross-platform mobile apps to web solutions.

Current Role: Frontend dev 
Focus: Next.js, React, React Native and Flutter
  `,
  skills: {
    frontend: [
      "React",
      "Next.js",
      "React Native",
      "Flutter",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    backend: [
      "Nest.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "PocketBase",
    ],
    tools: ["Git", "Docker", "Solidity", "Smart Contracts", "Figma"],
  },
  projects: [
    {
      id: 1,
      title: "CHARII-APP",
      stack: "Mobile Development",
      description:
        "Mobile crowdfunding app to discover and back tomorrow's products.",
      details:
        "Charii is a mobile crowdfunding app that allows users to browse curated campaigns, preview prototypes, and pledge support in one tap. Features include in-app chat with founders and real-time updates.",
      link: "https://play.google.com/store/apps/details?id=com.dreamslab.charii",
    },
    {
      id: 2,
      title: "CHARII-WEB v2",
      stack: "Next.js, React",
      description:
        "Flexible web application for crowdfunding founders and backers.",
      details:
        "A comprehensive web platform for launching campaigns, managing goals, and analyzing performance. Built for collaboration with a slick, scalable interface.",
      link: "https://www.charii.org/",
    },
    {
      id: 3,
      title: "AJIUM-PLATFORM",
      stack: "Blockchain, TON, Telegram Web App",
      description: "Next-generation blockchain-powered loyalty platform.",
      details:
        "AJIUM plugs into existing services via TON and Telegram. It delivers real-time, on-chain tracking of points, tamper-proof reward histories, and instant settlement without reconciliation headaches.",
      link: "https://t.me/AJIUMS_BOT?start=search",
    },
    {
      id: 4,
      title: "PHEASIT KHMER",
      stack: "Mobile UI Prototype",
      description: "Educational app for Khmer proverbs.",
      details:
        "An educational mobile app designed to help users discover and understand timeless Khmer sayings. This project focuses on preserving Cambodia's rich heritage in a digital format.",
      link: "https://bunnavoit.vercel.app/work",
    },
    {
      id: 5,
      title: "POS COMPUTER SHOP",
      stack: "Figma, UI/UX",
      description: "Mobile-first point-of-sale solution.",
      details:
        "A mobile-first POS system designed for computer and electronics retailers. Features role-based stock control for admins, managers, and sales staff to ensure secure operations.",
      link: "https://www.figma.com/design/TnKukaoahfbcpmfkpD9WW9/Mobile-POS-System-for-Computer-Shop?node-id=0-1&t=wG0Ser5P2H4hLJh1-1",
    },
  ] as Project[],
  contact: {
    email: "Contact via Telegram/LinkedIn",
    github: "github.com/Bunnavoit",
    linkedin: "linkedin.com/in/kosal-bunnavoit-196620296",
    telegram: "t.me/Bunnavoit",
  },
};

export type ExperienceEntry = {
  organization: string;
  title: string;
  start: string;
  end: string;
  context: string;
  displayRange: string;
};

export type EducationEntry = {
  degree: string;
  field: string;
  institution: string;
  years: string;
};

export type Profile = {
  name: string;
  headline: string;
  intro: string[];
  location: string;
  focus: string;
  tools: string;
  status: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  portrait: string | null;
};

export const profile: Profile = {
  name: "Yury Davydov",
  headline: "AI engineer. I build LLM features, recommenders and real-time vision.",
  intro: [
    "Hi, I'm Yury. I started out in physics and did research for a while: 17 papers, mostly on spiking neural networks and computer vision.",
    "Then I switched to real-time computer vision, getting cameras and motion sensors to work together fast enough to track things 200 times a second.",
    "These days I build AI features for consumer apps that people actually pay for: LLM chat, recommendations, image and video generation. I like owning a feature from the model all the way to the screen, and I work with AI coding agents every day.",
    "I'm in Bangkok and looking for my next role. If something here sounds useful to you, just send me an email.",
  ],
  location: "Bangkok, Thailand (happy to work remotely)",
  focus: "LLM serving and routing, recommenders, computer vision",
  tools:
    "Python, C++, TypeScript, Go · PyTorch · vLLM · FastAPI · PostgreSQL · Docker/Kubernetes",
  status: "looking for my next role",
  experience: [
    {
      organization: "Studio Neiro",
      title: "AI Engineer",
      start: "2025-06",
      end: "present",
      context: "Consumer AI apps, iOS and web, remote",
      displayRange: "Jun 2025 – present",
    },
    {
      organization: "MotionX Studio",
      title: "AI Engineer",
      start: "2023-10",
      end: "2025-06",
      context: "Real-time computer vision research and development, Bangkok",
      displayRange: "Oct 2023 – Jun 2025",
    },
    {
      organization: "VIA Technologies",
      title: "Intelligent Vision intern",
      start: "2023-02",
      end: "2023-06",
      context: "Taipei",
      displayRange: "Feb 2023 – Jun 2023",
    },
  ],
  education: [
    {
      degree: "M.S.",
      field: "Mechanical Engineering & Automation",
      institution: "National Taipei University of Technology",
      years: "2021–2023",
    },
    {
      degree: "B.S.",
      field: "Physics with Honors",
      institution: "Moscow State University",
      years: "2016–2020",
    },
  ],
  portrait: "/profile.png",
};

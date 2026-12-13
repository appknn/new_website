type Project = {
  name: string;
  stack: string[];
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    name: "Warehouse Sortation Simulator",
    stack: ["Python", "PostgreSQL", "SQL", "Docker", "Flask"],
    description:
      "Simulates warehouse sortation and records package outcomes in PostgreSQL.",
    url: "https://github.com/appknn/warehouse-sortation-simulator",
  },
  {
    name: "Pomodoro Timer",
    stack: ["Python", "PyQt6", "Git", "GitHub"],
    description:
      "A desktop timer with a graphical countdown for focused work sessions.",
    url: "https://github.com/appknn/pomodoro-timer",
  },
  {
    name: "Personal Website",
    stack: [
      "React",
      "TypeScript",
      "HTML",
      "CSS",
      "Vite",
      "Node.js",
      "GitHub Actions",
      "GitHub Pages",
    ],
    description:
      "Built a responsive portfolio with smooth navigation and scroll-driven background animations.",
    url: "https://github.com/appknn/new_website",
  },
  {
    name: "Retail Sales Analysis",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
      "Power BI",
    ],
    description:
      "Cleans retail transaction data and examines prices, quantities, and spending across categories.",
    url: "https://github.com/appknn/messy-retail-analysis",
  },
];

export const upcomingProjects: Project[] = [
  {
    name: "BioGraph",
    stack: ["Vue 3", "TypeScript", "GraphQL"],
    description:
      "Early prototype for exploring relationships between biomedical entities and tracing them to their sources. The current demo uses fictional data.",
    url: "https://github.com/appknn/biograph",
  },
];

export const githubUrl = "https://github.com/appknn";

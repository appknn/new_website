type Project = {
  name: string
  stack: string
  description: string
  url?: string
}

export const projects: Project[] = [
  {
    name: 'Warehouse Sortation Simulator',
    stack: 'Python [G PostgreSQL [G Docker',
    description: 'Simulates warehouse sortation and records package outcomes in PostgreSQL.',
  },
  {
    name: 'Pomodoro Timer',
    stack: 'Python [G PyQt6',
    description: 'A desktop timer with a graphical countdown for focused work sessions.',
  },
  {
    name: 'Retail Sales Analysis',
    stack: 'Python [G pandas',
    description: 'Cleans retail transaction data and examines prices, quantities, and spending across categories.',
  },
]

export const githubUrl = "https://github.com/appknn"

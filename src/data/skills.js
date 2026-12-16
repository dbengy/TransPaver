/**
 * ===================================================================
 *  SKILLS  —  add, remove or reorder freely.
 *
 *  Each category:   { id, title, icon, skills: [ { name, level } ] }
 *  `level` is a credible 1–4 scale, deliberately NOT a percentage:
 *     1 = Familiar   2 = Working knowledge   3 = Proficient   4 = Advanced
 *
 *  TODO: These entries are SAMPLE content that fits a transport /
 *  pavement researcher. Review every line and adjust the level (or
 *  delete the skill) so it reflects your real experience.
 *
 *  Available icon names:  Ruler · FlaskConical · BarChart3 · Code2 · Users
 * ===================================================================
 */

export const LEVELS = {
  1: 'Familiar',
  2: 'Working knowledge',
  3: 'Proficient',
  4: 'Advanced',
}

export const skillCategories = [
  {
    id: 'engineering',
    title: 'Engineering & Technical',
    icon: 'Ruler',
    skills: [
      { name: 'Pavement materials & asphalt mix design', level: 3 },
      { name: 'Cold mix asphalt', level: 3 },
      { name: 'Laboratory materials testing', level: 3 },
      { name: 'Transport & road safety fundamentals', level: 2 },
      { name: 'Sustainable construction materials', level: 3 },
    ],
  },
  {
    id: 'research',
    title: 'Research & Data Analysis',
    icon: 'FlaskConical',
    skills: [
      { name: 'Experimental design', level: 3 },
      { name: 'Environmental leaching studies', level: 3 },
      { name: 'Statistical analysis', level: 2 },
      { name: 'Literature review & synthesis', level: 3 },
      { name: 'Academic writing', level: 3 },
    ],
  },
  {
    id: 'digital',
    title: 'Programming & Digital Tools',
    icon: 'Code2',
    skills: [
      { name: 'Python (data analysis)', level: 2 },
      { name: 'Microsoft Excel', level: 3 },
      { name: 'Data visualisation', level: 2 },
      { name: 'Git & GitHub', level: 2 },
      { name: 'Web development (React)', level: 1 },
    ],
  },
  {
    id: 'professional',
    title: 'Professional & Communication',
    icon: 'Users',
    skills: [
      { name: 'Technical report writing', level: 3 },
      { name: 'Research presentation', level: 3 },
      { name: 'Project planning', level: 2 },
      { name: 'Teamwork & collaboration', level: 3 },
    ],
  },
]

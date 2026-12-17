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
      { name: 'Laboratory materials testing', level: 3 },
    ],
  },
  {
    id: 'digital',
    title: 'Programming & Digital Tools',
    icon: 'Code2',
    skills: [
      { name: 'Python (Machine Learning)', level: 3 },
      { name: 'Autocad Civil 3D', level: 3 },
      { name: 'ArcGIS', level: 2 },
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

export const courses = [
  {
    id: 'vue-mastery',
    title: 'Vue 3 Component Mastery',
    category: 'Frontend',
    level: 'Intermediate',
    duration: '6 weeks',
    lessons: 24,
    instructor: 'Mina Sok',
    rating: 4.8,
    students: 128,
    status: 'Open',
    summary: 'Build reusable Vue interfaces with routing, forms, and state patterns.',
    outcomes: [
      'Compose nested layouts and route-driven UIs',
      'Manage component communication cleanly',
      'Ship polished frontend homework projects',
    ],
  },
  {
    id: 'design-systems',
    title: 'Design Systems for Developers',
    category: 'UI Engineering',
    level: 'Advanced',
    duration: '4 weeks',
    lessons: 18,
    instructor: 'Rina Chen',
    rating: 4.7,
    students: 84,
    status: 'Draft',
    summary: 'Turn scattered components into a consistent, scalable design system.',
    outcomes: [
      'Create reusable tokens and patterns',
      'Document components for teams',
      'Reduce UI inconsistency across projects',
    ],
  },
  {
    id: 'api-foundations',
    title: 'API Foundations with Node',
    category: 'Backend',
    level: 'Beginner',
    duration: '5 weeks',
    lessons: 20,
    instructor: 'Dara Lim',
    rating: 4.6,
    students: 146,
    status: 'Open',
    summary: 'Learn REST fundamentals, validation, and deployment-ready API structure.',
    outcomes: [
      'Model routes and controllers clearly',
      'Validate and secure API inputs',
      'Connect frontend projects to backend data',
    ],
  },
]

export function getCourseById(courseId) {
  return courses.find((course) => course.id === courseId) ?? null
}

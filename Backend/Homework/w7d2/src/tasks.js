let tasks = [
  {
    id: 1,
    title: 'Learn Express.js',
    description: 'Complete Express tutorial and build an API',
    completed: false,
    priority: 'high',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Practice REST APIs',
    description: 'Build multiple API endpoints',
    completed: true,
    priority: 'medium',
    createdAt: new Date().toISOString()
  }
];
module.exports = tasks;
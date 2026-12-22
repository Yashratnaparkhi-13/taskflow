const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', 'src', '.env') });

const Task = require('../src/models/Task');
const { connectDatabase, disconnectDatabase } = require('../src/config/database');

const sampleTasks = [
  {
    title: 'Plan project kickoff',
    description: 'Prepare agenda and confirm stakeholders.',
    status: 'done',
    priority: 'high',
  },
  {
    title: 'Build task API',
    description: 'Implement CRUD endpoints and validation.',
    status: 'in-progress',
    priority: 'high',
  },
  {
    title: 'Write project documentation',
    description: 'Document setup and API usage.',
    status: 'todo',
    priority: 'medium',
  },
];

async function seed() {
  await connectDatabase();
  await Task.deleteMany({});
  await Task.insertMany(sampleTasks);
  console.log(`Seeded ${sampleTasks.length} tasks`);
  await disconnectDatabase();
}

seed().catch(async (error) => {
  console.error('Seed failed:', error.message);
  await disconnectDatabase();
  process.exit(1);
});

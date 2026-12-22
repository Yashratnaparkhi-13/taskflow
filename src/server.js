const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = require('./app');
const { connectDatabase, disconnectDatabase } = require('./config/database');

const port = Number(process.env.PORT) || 3000;

async function startServer() {
  await connectDatabase();

  const server = app.listen(port, () => {
    console.log(`TaskFlow listening on http://localhost:${port}`);
  });

  const shutdown = async (signal) => {
    console.log(`\n${signal} received, shutting down`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch((error) => {
  console.error('Failed to start TaskFlow:', error.message);
  process.exit(1);
});

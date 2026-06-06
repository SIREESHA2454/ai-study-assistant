// server.js

import './src/config/env.js'; // Validate env vars FIRST before anything else
import app from './src/app.js';
import './src/config/db.js';
import { config } from './src/config/env.js';

const PORT = config.port || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${config.nodeEnv}`);
});
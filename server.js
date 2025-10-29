import express from 'express';
import cors from 'cors';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const app = express();
const port = 3001;

// Resolve __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Enable CORS for frontend (React app at port 3000)
app.use(cors());

// Endpoint to serve the JSON data
app.get('/api/route', (req, res) => {
  const dataPath = join(__dirname, 'public', 'dummy-route.json');
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading JSON:', err);
      return res.status(500).json({ error: 'Failed to read JSON file' });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});

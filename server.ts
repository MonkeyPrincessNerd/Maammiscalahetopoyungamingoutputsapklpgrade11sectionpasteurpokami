import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import fs from 'fs';
import { DEFAULT_PLANTS } from './src/data/defaultPlants.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data_store');
const PLANTS_FILE = path.join(DATA_DIR, 'saved_plants.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'saved_settings.json');

// Ensure data_store directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial default settings
const INITIAL_SETTINGS = {
  bookTitle: 'Sampung Medisinal na mga Halaman.',
  bookSubtitle: 'Isang lista ng mga medisinal na halaman na mkikita sa lokal na lugar, ipinasa kay Mrs. Rey-An Dedales Miscala, para sa PKLP',
  ownerName: 'TomPaul',
  pangwakasText: 'Ang website na ito ay nagsisilbi bilang karagdagang impormasyon tungkol sa aming digital booklet. Salamat sa pagbisita at bagbasa sa website na ito. Made with love, Thomas and Paul..',
  themeColor: 'emerald',
  soundEnabled: true,
};

// Load backend plants from disk or initial defaults
let backendPlants = JSON.parse(JSON.stringify(DEFAULT_PLANTS));
if (fs.existsSync(PLANTS_FILE)) {
  try {
    const content = fs.readFileSync(PLANTS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed) && parsed.length > 0) backendPlants = parsed;
  } catch (e) {
    console.error('Failed to load saved_plants.json:', e);
  }
}

// Load backend settings from disk or initial defaults
let backendSettings = { ...INITIAL_SETTINGS };
if (fs.existsSync(SETTINGS_FILE)) {
  try {
    const content = fs.readFileSync(SETTINGS_FILE, 'utf-8');
    const parsed = JSON.parse(content);
    if (parsed && typeof parsed === 'object') backendSettings = { ...INITIAL_SETTINGS, ...parsed };
  } catch (e) {
    console.error('Failed to load saved_settings.json:', e);
  }
}

function savePlantsToDisk() {
  try {
    fs.writeFileSync(PLANTS_FILE, JSON.stringify(backendPlants, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to save plants to disk:', e);
  }
}

function saveSettingsToDisk() {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(backendSettings, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to save settings to disk:', e);
  }
}

const ADMIN_PIN = process.env.ADMIN_PIN || '042210!@#$%^&*()';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));


  const verifyAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const pin = req.headers['x-admin-pin'] || req.body.adminPin;
    if (pin === ADMIN_PIN) {
      return next();
    }
    return res.status(401).json({
      success: false,
      error: 'Unauthorized: Invalid Admin PIN. Website editing is restricted to backend administrators only.',
    });
  };

  // Public GET endpoints
  app.get('/api/plants', (_req, res) => {
    return res.json({ success: true, data: backendPlants });
  });

  app.get('/api/settings', (_req, res) => {
    return res.json({ success: true, data: backendSettings });
  });

  // Admin Verification
  app.post('/api/admin/verify-pin', (req, res) => {
    const { pin } = req.body;
    if (pin === ADMIN_PIN) {
      return res.json({ success: true, message: 'Admin authentication successful' });
    }
    return res.status(401).json({ success: false, error: 'Maling Admin PIN.' });
  });

  // Admin Protected PUT endpoint to update a plant on the backend
  app.put('/api/admin/plants/:id', verifyAdmin, (req, res) => {
    const id = parseInt(req.params.id, 10);
    const updatedPlant = req.body.plant;

    if (!updatedPlant || isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid plant payload' });
    }

    const index = backendPlants.findIndex((p: any) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Plant not found' });
    }

    backendPlants[index] = { ...backendPlants[index], ...updatedPlant, id };
    savePlantsToDisk();
    return res.json({ success: true, data: backendPlants[index] });
  });

  // Admin Protected PUT endpoint to update settings
  app.put('/api/admin/settings', verifyAdmin, (req, res) => {
    const { settings: newSettings } = req.body;
    if (!newSettings) {
      return res.status(400).json({ success: false, error: 'Invalid settings payload' });
    }
    backendSettings = { ...backendSettings, ...newSettings };
    saveSettingsToDisk();
    return res.json({ success: true, data: backendSettings });
  });

  // Admin Protected POST endpoint to reset all plants and settings to default
  app.post('/api/admin/reset-all', verifyAdmin, (_req, res) => {
    backendPlants = JSON.parse(JSON.stringify(DEFAULT_PLANTS));
    backendSettings = { ...INITIAL_SETTINGS };
    savePlantsToDisk();
    saveSettingsToDisk();
    return res.json({
      success: true,
      data: { plants: backendPlants, settings: backendSettings },
    });
  });

  // Admin Protected POST endpoint to reset all plants to default
  app.post('/api/admin/reset-plants', verifyAdmin, (_req, res) => {
    backendPlants = JSON.parse(JSON.stringify(DEFAULT_PLANTS));
    savePlantsToDisk();
    return res.json({ success: true, data: backendPlants });
  });

  // Sync / Restore endpoint (returns current server state to client)
  app.post('/api/sync-restore', (_req, res) => {
    return res.json({
      success: true,
      data: { plants: backendPlants, settings: backendSettings },
      restored: false,
    });
  });

  // Vite development middleware or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

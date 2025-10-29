import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// GET /api/protected-areas — dataset local
app.get('/api/protected-areas', (req, res) => {
  try {
    const filePath = path.join(process.cwd(), 'areas.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'No se pudo leer areas.json' });
  }
});

// GET /api/species-info?name=jaguar — Wikipedia summary
app.get('/api/species-info', async (req, res) => {
  const name = (req.query.name || 'jaguar').toString();
  const title = encodeURIComponent(name.charAt(0).toUpperCase() + name.slice(1));
  const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${title}`;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Wikipedia respondió ${r.status}`);
    const json = await r.json();
    res.json({
      ok: true,
      data: {
        title: json.title,
        extract: json.extract,
        thumbnail: json.thumbnail?.source || null,
        content_urls: json.content_urls?.desktop?.page || null
      }
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ API lista en http://localhost:${PORT}`);
});

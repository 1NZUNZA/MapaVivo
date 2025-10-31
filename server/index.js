import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Raíz opcional
app.get('/', (_req, res) => {
  res.send('Mapa Vivo API. Endpoints: /api/protected-areas, /api/species-info?name=..., /api/gbif');
});

/** GET /api/protected-areas — dataset local */
app.get('/api/protected-areas', (_req, res) => {
  try {
    const filePath = path.join(__dirname, 'areas.json');
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    res.json({ ok: true, data });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'No se pudo leer areas.json' });
  }
});

/** GET /api/species-info?name=jaguar — Wikipedia ES */
app.get('/api/species-info', async (req, res) => {
  const name  = (req.query.name || 'jaguar').toString();
  const title = encodeURIComponent(name.charAt(0).toUpperCase() + name.slice(1));
  const url   = `https://es.wikipedia.org/api/rest_v1/page/summary/${title}`;
  try {
    const r = await fetch(url, { headers: { accept: 'application/json' } });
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

/** GET api — puntos reales */
app.get('/api/gbif', async (req, res) => {
  try {
    const speciesKey = (req.query.speciesKey || '5219426').toString(); // Panthera onca
    const country    = (req.query.country || 'MX').toString();
    const limit      = Math.min(Number(req.query.limit) || 200, 300);
    const years      = (req.query.years || '2015,2025').toString();
    const [minY, maxY] = years.split(',').map(n => Number(n.trim()));

    const params = new URLSearchParams({
      taxon_key: speciesKey,
      country,
      hasCoordinate: 'true',
      limit: String(limit)
    });
    const base = 'https://api.gbif.org/v1/occurrence/search';
    const url  = `${base}?${params.toString()}&year=${minY}&year=${maxY}`;

    const r = await fetch(url, { headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(`GBIF respondió ${r.status}`);
    const j = await r.json();

    const points = (j.results || [])
      .filter(o => typeof o.decimalLatitude === 'number' && typeof o.decimalLongitude === 'number')
      .map(o => ({
        lat:  o.decimalLatitude,
        lng:  o.decimalLongitude,
        year: o.year ?? null,
        key:  o.key
      }));

    res.json({ ok: true, data: points, count: points.length });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`API lista en http://localhost:${PORT}`);
});

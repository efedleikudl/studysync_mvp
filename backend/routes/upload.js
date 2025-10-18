const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const pdf = require('pdf-parse');

const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  const dataBuffer = fs.readFileSync(req.file.path);
  try {
    const data = await pdf(dataBuffer);
    const rawText = data.text;

    // Einfache Gliederung des Textes nach Absätzen
    const paragraphs = rawText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

    // Themenvorschläge simulieren (z. B. erste 3 Abschnitte)
    const topics = paragraphs.slice(0, 3).map((p, i) => `Abschnitt ${i + 1}: ${p.substring(0, 200)}...`);

    res.json({
      text: rawText,
      suggestions: topics
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Fehler beim Lesen oder Verarbeiten der PDF-Datei.');
  }
});

module.exports = router;

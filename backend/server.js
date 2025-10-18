const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const chatRoute = require('./routes/chat');
const uploadRoute = require('./routes/upload');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/chat', chatRoute);
app.use('/chat/upload', uploadRoute);

// Statische Dateien aus dem Frontend-Build ausliefern
const frontendPath = path.join(__dirname, '../frontend/vite-project/dist');
app.use(express.static(frontendPath));

// Alle anderen Routen an das Frontend weiterleiten (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(3000, '0.0.0.0', () => console.log('Server läuft auf Port 3000'));

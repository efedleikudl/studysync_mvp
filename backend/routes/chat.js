const express = require('express');
const router = express.Router();
const axios = require('axios');

const MAX_PROMPT_LENGTH = 6000;

router.post('/', async (req, res) => {
  let { prompt } = req.body;
  if (prompt && prompt.length > MAX_PROMPT_LENGTH) {
    prompt = prompt.slice(0, MAX_PROMPT_LENGTH);
  }
  try {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: "arcee-ai/coder-large",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 512 // Begrenzung hinzugefügt
    }, {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    // Sicherstellen, dass choices und message existieren
    if (
      response.data &&
      Array.isArray(response.data.choices) &&
      response.data.choices.length > 0 &&
      response.data.choices[0].message &&
      response.data.choices[0].message.content
    ) {
      res.send(response.data.choices[0].message.content);
    } else {
      console.error("Antwortformat unerwartet:", response.data);
      res.status(500).send('Fehler: Unerwartetes Antwortformat von der KI');
    }
  } catch (err) {
    console.error("Antwort vom Server:", err.response?.data || err.message);
    res.status(500).send('Fehler bei der KI-Anfrage');
  }
});

module.exports = router;

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simple AI endpoint (placeholder)
app.post('/api/gurdev-ai', (req, res) => {
    const userMessage = req.body.message;
    // इथे तुम्ही खरी AI API call करू शकता (OpenAI, Gemini इ.)
    let reply = "मी Gurdev AI आहे. तुमच्या कुंडलीबद्दल विचारा!";
    if (userMessage.toLowerCase().includes("राशी")) {
        reply = "तुमची राशी मेष आहे (उदाहरण). अधिक माहितीसाठी जन्म तपशील द्या.";
    } else if (userMessage.toLowerCase().includes("उपाय") || userMessage.toLowerCase().includes("remedy")) {
        reply = "लाल किताबनुसार, सूर्य मजबूत करण्यासाठी रविवारी गूळ दान करा.";
    }
    res.json({ reply });
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

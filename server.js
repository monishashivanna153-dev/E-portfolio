const express = require('express');
const localtunnel = require('localtunnel');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (index.html, style.css, script.js) from the current folder
app.use(express.static(__dirname));

const server = app.listen(PORT, async () => {
  console.log(`\n🚀 Local server running at http://localhost:${PORT}`);

  try {
    // Expose the local port 3000 to the public internet
    const tunnel = await localtunnel({ port: PORT });
    console.log(`🌐 Public website URL: ${tunnel.url}`);

    tunnel.on('close', () => {
      console.log('Tunnel closed.');
    });
  } catch (err) {
    console.error('Error starting tunnel:', err);
  }
});

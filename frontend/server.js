const express = require('express');
const axios = require('axios');
const app = express();

const BACKEND_URL = process.env.BACKEND_URL || 'http://backend-service:5000';

app.get('/', async (req, res) => {
    try {
        const response = await axios.get(`${BACKEND_URL}/api/hello`);
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Microservices Demo</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 50px auto;
                        padding: 20px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    .container {
                        background: rgba(255, 255, 255, 0.1);
                        padding: 30px;
                        border-radius: 10px;
                        box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
                    }
                    h1 { color: #fff; }
                    .response {
                        background: rgba(255, 255, 255, 0.2);
                        padding: 20px;
                        border-radius: 5px;
                        margin-top: 20px;
                    }
                    pre {
                        background: rgba(0, 0, 0, 0.3);
                        padding: 15px;
                        border-radius: 5px;
                        overflow-x: auto;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>🚀 Microservices Demo</h1>
                    <p>Frontend Service (Node.js) → Backend Service (Python)</p>
                    <div class="response">
                        <h2>Backend Response:</h2>
                        <pre>${JSON.stringify(response.data, null, 2)}</pre>
                    </div>
                    <p><small>Deployed via Jenkins to Rancher Desktop</small></p>
                </div>
            </body>
            </html>
        `);
    } catch (error) {
        res.status(500).send(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Error</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        max-width: 800px;
                        margin: 50px auto;
                        padding: 20px;
                        background: #f44336;
                        color: white;
                    }
                </style>
            </head>
            <body>
                <h1>❌ Error connecting to backend</h1>
                <p>${error.message}</p>
            </body>
            </html>
        `);
    }
});

app.get('/health', (req, res) => {
    res.json({ status: 'healthy' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Frontend service listening on port ${PORT}`);
});

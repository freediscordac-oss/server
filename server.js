const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());
app.post('/log', (req, res) => {
    const entry = {
        time: new Date().toISOString(),
        ip: req.ip || req.headers['x-forwarded-for'] || 'unknown',
        ...req.body
    };
    fs.appendFileSync('logs.json', JSON.stringify(entry) + '\n');
    console.log('Logged:', entry);
    res.json({ status: 'ok' });
});
app.get('/ping', (req, res) => res.send('ok'));
app.listen(3000, () => console.log('Logger running on port 3000'));
const express = require('express');
const app = express();

app.use(express.json());

// Practice 12: Environment variable 
const greeting = process.env.GREETING || 'Hello from your first Express API'; 
app.get('/api/message', (req, res) => {
    res.json({ message: greeting });
});

// Practice 10: POST request
app.post('/api/notes', (req, res) => {
    const { name, note } = req.body;

    if (!name || !note) {
        return res.status(400).json({
            error: 'Both name and note are required.'
        });
    }

    res.status(201).json({
        message: 'Note received!',
        data: { name, note }
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});

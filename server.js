const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/test', (req, res) => {
    res.json({ message: 'Hello, this is a test!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
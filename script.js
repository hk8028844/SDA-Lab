const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Lab 13 Docker API!',
        version: '1.0.0',
        endpoints: ['/api/hello', '/api/students', '/api/info']
    });
});

// Hello endpoint
app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from a Dockerized Node.js app!' });
});

// Students endpoint
app.get('/api/students', (req, res) => {
    const students = [
        { id: 1, name: 'Alice', class: 'BESE-15' },
        { id: 2, name: 'Bob',   class: 'BESE-15' },
        { id: 3, name: 'Carol', class: 'BESE-15' }
    ];
    res.json(students);
});

// Info endpoint
app.get('/api/info', (req, res) => {
    res.json({
        course: 'SE-211: Software Design and Architecture',
        lab: 'Lab 13 - Docker',
        instructor: 'Mehvish Rashid',
        class: 'BESE-15'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

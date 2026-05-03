const express = require('express');
const router = express.Router();
const db = require('../db/db');
const path = require('path');

// Home Page
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Add Page
router.get('/add', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/add.html'));
});

// Save Data
router.post('/add', (req, res) => {
    const { name, age, gender, health } = req.body;

    const sql = "INSERT INTO children (name, age, gender, health) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, age, gender, health], (err) => {
        if (err) throw err;
        res.redirect('/view');
    });
});

// View Data
router.get('/view', (req, res) => {
    db.query("SELECT * FROM children", (err, result) => {
        if (err) throw err;

        let html = `
        <h2>Children List</h2>
        <a href="/add">Add Child</a><br><br>
        `;

        result.forEach(child => {
            html += `
                <p>
                    ${child.name} - ${child.age} - ${child.gender} - ${child.health}
                    <a href="/delete/${child.id}">Delete</a>
                </p>
            `;
        });

        res.send(html);
    });
});

// Delete
router.get('/delete/:id', (req, res) => {
    db.query("DELETE FROM children WHERE id = ?", [req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/view');
    });
});

module.exports = router;
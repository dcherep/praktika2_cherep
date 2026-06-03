const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// GET /trips — получить все поездки
app.get('/trips', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM trips ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка загрузки поездок' });
    }
});

// POST /trips — создать поездку
app.post('/trips', async (req, res) => {
    const { title, city, start_date, end_date, status } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO trips (title, city, start_date, end_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, city, start_date, end_date, status || 'planned']
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка создания поездки' });
    }
});

// PUT /trips/:id — обновить поездку
app.put('/trips/:id', async (req, res) => {
    const { id } = req.params;
    const { title, city, start_date, end_date, status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE trips SET title=$1, city=$2, start_date=$3, end_date=$4, status=$5 WHERE id=$6 RETURNING *',
            [title, city, start_date, end_date, status, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Поездка не найдена' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка обновления' });
    }
});

// DELETE /trips/:id — удалить поездку
app.delete('/trips/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM trips WHERE id=$1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Поездка не найдена' });
        }
        res.json({ message: 'Поездка удалена' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка удаления' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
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
// ===== ЧЕК-ЛИСТ =====

// Получить все пункты чек-листа для поездки
app.get('/trips/:tripId/checklist', async (req, res) => {
    const { tripId } = req.params;
    try {
        const result = await pool.query(
            'SELECT * FROM checklist WHERE trip_id = $1 ORDER BY id',
            [tripId]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка загрузки чек-листа' });
    }
});

// Добавить пункт в чек-лист
app.post('/checklist', async (req, res) => {
    const { trip_id, text } = req.body;
    if (!trip_id || !text) {
        return res.status(400).json({ error: 'trip_id и text обязательны' });
    }
    try {
        const result = await pool.query(
            'INSERT INTO checklist (trip_id, text) VALUES ($1, $2) RETURNING *',
            [trip_id, text]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка добавления пункта' });
    }
});

// Обновить статус пункта (is_checked)
app.patch('/checklist/:id', async (req, res) => {
    const { id } = req.params;
    const { is_checked } = req.body;
    try {
        const result = await pool.query(
            'UPDATE checklist SET is_checked = $1 WHERE id = $2 RETURNING *',
            [is_checked, id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Пункт не найден' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка обновления пункта' });
    }
});

// Удалить пункт из чек-листа
app.delete('/checklist/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM checklist WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Пункт не найден' });
        }
        res.json({ message: 'Пункт удалён' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка удаления пункта' });
    }
});
// ===== ОЦЕНКА ПРОЕКТА =====

// Получить среднюю оценку
app.get('/ratings/average', async (req, res) => {
    try {
        const result = await pool.query('SELECT AVG(rating)::FLOAT as avg FROM project_ratings');
        const avg = result.rows[0]?.avg || 0;
        res.json({ average: Math.round(avg * 10) / 10 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка получения оценок' });
    }
});

// Добавить новую оценку
app.post('/ratings', async (req, res) => {
    const { rating } = req.body;
    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Оценка должна быть от 1 до 5' });
    }
    try {
        await pool.query('INSERT INTO project_ratings (rating) VALUES ($1)', [rating]);
        // Получаем новую среднюю
        const avgResult = await pool.query('SELECT AVG(rating)::FLOAT as avg FROM project_ratings');
        const avg = avgResult.rows[0]?.avg || 0;
        res.json({ average: Math.round(avg * 10) / 10 });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка сохранения оценки' });
    }
});
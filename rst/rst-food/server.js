import express from 'express';
import cors from 'cors';
import { pool } from './db_conn.js';

const app = express();
app.use(cors());
app.use(express.json());

// API
app.post('/food', async (req, res) => {
	const { title, price, cuisine } = req.body;
	try {
		const result = await pool.query(
			'INSERT INTO food (title, price, cuisine) VALUES ($1, $2, $3) RETURNING *',
			[title, price, cuisine]
		);
		res.status(201).json(result.rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

app.get('/food', async (req, res) => {
	try {
		const result = await pool.query('SELECT * FROM food');
		res.json(result.rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

app.get('/food/:id', async (req, res) => {
	const { id } = req.params;
	try {
		const result = await pool.query('SELECT * FROM food WHERE id = $1', [id]);
		if (result.rows.length === 0) {
			return res.status(404).json({ error: 'Food item not found' });
		}
		res.json(result.rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

const PORT = 3001;

app.listen(PORT, () => {
	console.log(`Food Server is running on port ${PORT}`);
});
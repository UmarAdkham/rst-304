import express from 'express';
import cors from 'cors';
import { pool } from './db_conn.js';

const app = express();
app.use(cors());
app.use(express.json());

// API
app.post('/', async (req, res) => {
	const { fullname, age } = req.body;
	try {
		const result = await pool.query(
			'INSERT INTO users (fullname, age) VALUES ($1, $2) RETURNING *',
			[fullname, age]
		);
		res.status(201).json(result.rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

app.get('/', async (req, res) => {
	try {
		const result = await pool.query('SELECT * FROM users');
		res.json(result.rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

app.get('/:id', async (req, res) => {
	const { id } = req.params;
	try {
		const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
		if (result.rows.length === 0) {
			return res.status(404).json({ error: 'User not found' });
		}
		res.json(result.rows[0]);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: 'Database error' });
	}
});

const PORT = 3003;

app.listen(PORT, () => {
	console.log(`Food Server is running on port ${PORT}`);
});
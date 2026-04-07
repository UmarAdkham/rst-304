import { Pool } from 'pg';

export const pool = new Pool({
	user: 'postgres',
	host: 'localhost',
	database: 'rst-food',
	password: '1234',
	port: 5400,
});

pool.connect()
	.then(() => console.log('Connected to the FOOD database'))
	.catch((err) => console.error('Food Database connection error:', err));


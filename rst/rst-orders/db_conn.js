import { Pool } from 'pg';

export const pool = new Pool({
	user: 'postgres',
	host: 'localhost',
	database: 'rst-orders',
	password: '1234',
	port: 5400,
});

pool.connect()
	.then(() => console.log('Connected to the ORDERS database'))
	.catch((err) => console.error('Orders Database connection error:', err));

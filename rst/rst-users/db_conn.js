import { Pool } from 'pg';

export const pool = new Pool({
	user: 'postgres',
	host: 'localhost',
	database: 'rst-users',
	password: '1234',
	port: 5400,
});

pool.connect()
	.then(() => console.log('Connected to the USERS database'))
	.catch((err) => console.error('Users Database connection error:', err));

import express from 'express';
import cors from 'cors';
import {pool} from './db_conn.js';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3003;

app.listen(PORT, () => {
	console.log(`Users Server is running on port ${PORT}`);
});
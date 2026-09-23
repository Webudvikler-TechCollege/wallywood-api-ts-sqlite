import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { userRoutes } from './routes/userRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { homeRoutes } from './routes/homeRoutes.js';
import { posterRoutes } from './routes/posterRoutes.js';
import { genreRoutes } from './routes/genreRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use('/', homeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/posters', posterRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

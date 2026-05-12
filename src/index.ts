import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { userRoutes } from './routes/userRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { tripRoutes } from './routes/tripRoutes.js';
import { bookingRoutes } from './routes/bookingRoutes.js';
import { reviewRoutes } from './routes/reviewRoutes.js';
import { homeRoutes } from './routes/homeRoutes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use('/', homeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trips', tripRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

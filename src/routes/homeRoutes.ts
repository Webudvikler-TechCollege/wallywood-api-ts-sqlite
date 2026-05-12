import { Router } from 'express';

const routes = Router();

routes.get('/', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.json({
    name: 'WeGo API',
    endpoints: {
      trips: `${baseUrl}/api/trips`,
      bookings: `${baseUrl}/api/bookings`,
      reviews: `${baseUrl}/api/reviews`,
      users: `${baseUrl}/api/users`,
      auth: `${baseUrl}/api/auth`,
    },
  });
});

export const homeRoutes = routes;

import express from 'express';
import urlRoutes from './routes/url.routes.js';
import { connect } from './config/redis.config.js';

const app = express();
const PORT = process.env.PORT || 3000;
const URL = process.env.BASE_URL;

app.use(express.json());

app.use('/', urlRoutes);

app.get('/', (req, res) => {
    res.send('URL Shortener API is running');
});

connect()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on ${URL}`);
        });
    })
    .catch((err) => {
        console.error('Failed to connect to Redis:', err);
        process.exit(1);
    });

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routers/auth.route.js';
import propertyRoutes from './routers/property.route.js';
import favouriteRoutes from './routers/favourite.route.js';
import { errorHandler } from './middleware/errror.middleware.js';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({
    origin: ["http://localhost:3000","http://localhost:5173"],
    credentials: true
}));

app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/favourites', favouriteRoutes);


app.use(errorHandler);

export default app;

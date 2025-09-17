import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
const { connectToDatabase } = require('./database/conection')
import errorMiddleware from './middlewares/ErrorMiddleware';
import path from 'path';

dotenv.config(); // Load the .env variables
const port = process.env.PORT || 5000;
const app = express();

// Middleware to use Jsons
app.use(express.json());

// Para poder subir imagenes
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve images
app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

// Cors Options 
const corsOptions = {
  origin: [
    'http://localhost:3000',             // desarrollo local
    'http://localhost:3001',             // si usas otro puerto en local
    'https://rbgfinques.com',            // producción HTTPS
    'http://rbgfinques.com'              // producción HTTP (opcional, mejor evitarlo)
  ],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
// const corsOptions = {
//     origin: 'http://rbgfinques.com:3000', // Ensure this is the correct port for your React app
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
//     allowedHeaders: ['Content-Type', 'Authorization'],
//     preflightContinue: false,
//     optionsSuccessStatus: 204,
//     credentials: true, // Indicates if the response to the pre-flight request can expose credentials
// };
app.use(cors(corsOptions));

// Try BBDD connection
connectToDatabase()

// Health check
// @ts-ignore
app.get("/api", (_req, res: Response) => {
    return res.status(200).json({
        status: "healthy",
    });
});

// API Routes
const prefix = '/api';
const UserRoutes = require('./routes/UserRourtes');
const PisoRoutes = require('./routes/PisoRoutes');
app.use(prefix, UserRoutes, PisoRoutes);
app.use(errorMiddleware);

// WEB Routes
app.get("/", (req, res) => {
    res.redirect("http://rbgfinques.com:3001");
});

// Error handling
process.on('unhandledRejection', (error, promise) => {
    console.log('Unhandled promise rejection', promise);
    console.log('Error: ', error);
});

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});

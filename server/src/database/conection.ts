import mongoose from 'mongoose';

// Load .env Variables
import dotenv from 'dotenv';
dotenv.config(); // Load the .env variables

const MONGO_URI: string = process.env.MONGO_URI as string;

// Connect to the database
export const connectToDatabase = async () => {
    console.log("Conecting to BBDD...");
    
    try {
        await mongoose.connect(MONGO_URI, {});
        console.log('Conexión exitosa a MongoDB');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        process.exit(1); // Exit process if connection fails
    }
};

// Verify if the connection is established
export const verifyConnection = () => {
    return mongoose.connection.readyState === 1;
};

// Close the connection
export const closeConnection = async () => {
    await mongoose.connection.close();
};
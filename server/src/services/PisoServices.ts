const axios = require('axios').default;
import dotenv from 'dotenv';
dotenv.config(); // Load the .env variables

async function getPisoLocation(houseNumber: String, street: String, postalCode: String, city: String, state: String, country: String) {
    try {
        const url: String = `${process.env.GAOAPIFY_URL}housenumber=${houseNumber}&street=${street}&postalcode=${postalCode}&city=${city}&state=${state}&country=${country}&apiKey=${process.env.GEOAPIIFY_KEY}`;
        const response = await axios.get(url);
        return response.data.features[0];
    } catch (error: any) {
        return error;
    }
}

function locationAproximation(longitude: number, latitude: number, radius: number = 100, points: number = 10): number[][] { 
    const earthRadius = 6371000; // Radio de la Tierra en metros
    const circlePoints: number[][] = []; // Array de arrays de números

    if (isNaN(longitude) || isNaN(latitude)) {
        throw new Error("Longitude and latitude must be valid numbers");
    }

    for (let i = 0; i < points; i++) {
        const angle = (i * 2 * Math.PI) / points;
        const dx = radius * Math.cos(angle);
        const dy = radius * Math.sin(angle);

        // Convertimos metros a grados
        const newLatitude = latitude + (dy / earthRadius) * (180 / Math.PI);
        const newLongitude = longitude + (dx / (earthRadius * Math.cos(latitude * Math.PI / 180))) * (180 / Math.PI);

        // Guardamos las coordenadas en formato [lat, lon]
        circlePoints.push([newLatitude, newLongitude]);
    }

    return circlePoints;
}


module.exports = {
    getPisoLocation,
    locationAproximation
}
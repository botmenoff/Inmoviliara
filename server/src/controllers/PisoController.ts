const Pisos = require('../models/Pisos');
const Location = require('../models/Location');
const PisoServices = require('../models/PisoServices');
const PisoMedias = require('../models/PisoMedias');
const PisoFavourites = require('../models/PisoFavourites');
const User = require('../models/Users');
import { Request, Response } from 'express';
import mongoose from "mongoose";
const { getIdFromToken } = require('../services/UserServices');
const { getPisoLocation } = require('../services/PisoServices');
const { locationAproximation } = require('../services/PisoServices');

// CREATE PISO
const createPiso = async (req: Request, res: Response) => {
    // Get the token of the header
    const token = req.headers['authorization'];
    if (token === undefined) {
        return res.status(400).json({ message: 'Token is required' });
    }
    // Get the id of the user with the token
    const userId = await getIdFromToken(token);
    // Find the user with the id
    const user = await User.findById(userId);
    if (!user) {
        return res.status(400).json({ message: 'User not found' });
    }

    // Create piso
    const { name, description, price, squareMeters, numberOfRooms, numberOfBathrooms, pisoType, pisoMonatary, sqareMetersParcel, groupLocation } = req.body;
    // Build the object
    const newPiso = await new Pisos({
        name,
        description,
        price,
        squareMeters,
        sqareMetersParcel,
        numberOfRooms,
        numberOfBathrooms,
        pisoType,
        pisoMonatary,
        userRef: user._id,
        groupLocation
    });

    // Save the object
    await newPiso.save();

    // LOCATION DATA
    const { houseNumber, street, postalCode, city } = req.body;
    // Get the location data
    const locationData = await getPisoLocation(houseNumber, street, postalCode, city, "Catalunya", "España");
    // console.log("PROPERTIES");
    // console.log(locationData.properties);
    // console.log("ALL OBJECT");
    // console.log(locationData);

    if (!locationData) {
        return res.status(404).json({ message: "Ubicación no encontrada" });
    }

    const locationDataProperties = locationData.properties;

    // Get the aproximate coordinates
    const locationAprox = locationAproximation(locationDataProperties.lon, locationDataProperties.lat, 500, 12)

    // Create a new location property
    const newLocation = await new Location({
        country_code: locationDataProperties.country_code,
        housenumber: houseNumber || null,
        street: locationDataProperties.street || street,
        country: locationDataProperties.country,
        postcode: locationDataProperties.postcode || postalCode,
        state: "Catalunya",
        district: locationDataProperties.district,
        city: locationDataProperties.city,
        county: "España",
        lon: locationDataProperties.lon,
        lat: locationDataProperties.lat,
        result_type: locationDataProperties.result_type,
        formatted: locationDataProperties.formatted,
        locationAproximation: locationAprox,
        pisoRef: newPiso._id
    });
    // Save the object
    newLocation.save();

    // Get the services of the Piso
    const { wifi, tv, cocina, galeria, garaje, piscina, aireAcondicionado, calefaccion, terraza, balcon, jardin, terreno } = req.body;
    // Build the object with default values
    const newPisoServices = await new PisoServices({
        wifi: wifi !== undefined ? wifi : false,
        tv: tv !== undefined ? tv : false,
        cocina: cocina !== undefined ? cocina : false,
        galeria: galeria !== undefined ? galeria : false,
        garaje: garaje !== undefined ? garaje : false,
        piscina: piscina !== undefined ? piscina : false,
        aireAcondicionado: aireAcondicionado !== undefined ? aireAcondicionado : false,
        calefaccion: calefaccion !== undefined ? calefaccion : false,
        terraza: terraza !== undefined ? terraza : false,
        balcon: balcon !== undefined ? balcon : false,
        jardin: jardin !== undefined ? jardin : false,
        terreno: terreno !== undefined ? terreno : false,
        pisoRef: newPiso._id
    });
    // Save the services
    newPisoServices.save();
    res.status(201).json({ location: newLocation, piso: newPiso, pisoServices: newPisoServices });
}

// GET ALL PISOS
const getPisos = async (req: Request, res: Response) => {
    try {
        const token = req.header('Authorization');
        const groupLocation = req.query.groupLocation as string | undefined;

        let userId: string | null = null;
        let isAdmin = false;

        if (token) {
            try {
                userId = await getIdFromToken(token);
                const user = await User.findById(userId).lean();
                if (user) {
                    isAdmin = user.isAdmin || false;
                }
            } catch (err) {
                return res.status(401).json({ message: 'Token inválido' });
            }
        }

        // Filtro base: si no es admin, ocultar los pisos con hidden: true
        const baseFilter: any = isAdmin ? {} : { hidden: { $ne: true } };

        // Agrega groupLocation si se pasó como parámetro
        if (groupLocation) {
            baseFilter.groupLocation = groupLocation;
        }

        const pisos = await Pisos.find(baseFilter).select('-__v').lean();

        const pisosWithDetails = await Promise.all(
            pisos.map(async (piso: any) => {
                const location = await Location.findOne({ pisoRef: piso._id })
                    .select(
                        '-_id -views -__v -pisoRef -country_code -housenumber -street -country -postcode -state -district -city -county -lon -lat -result_type -suburb -formatted'
                    )
                    .lean();

                const services = await PisoServices.findOne({ pisoRef: piso._id })
                    .select('-_id -views -__v -pisoRef')
                    .lean();

                const pisoMedias = await PisoMedias.find({ pisoRef: piso._id })
                    .select('-_id -views -__v -pisoRef')
                    .lean();

                let isFavourite = false;

                if (userId) {
                    const fav = await PisoFavourites.findOne({
                        pisoRef: piso._id,
                        userRef: userId
                    });
                    isFavourite = !!fav;
                }

                return { ...piso, location, services, pisoMedias, isFavourite };
            })
        );

        const pisosVisible = pisosWithDetails.filter(p => p !== null);

        res.status(200).json({ message: pisosVisible });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving pisos', error });
    }
};


// GET PISO BY ID
const getPisoById = async (req: Request, res: Response) => {
    try {
        const { pisoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(pisoId)) {
            return res.status(400).json({ message: "Invalid pisoId format" });
        }

        const token = req.header('Authorization');
        let userId: string | null = null;

        if (token) {
            try {
                userId = await getIdFromToken(token);
            } catch (err) {
                return res.status(401).json({ message: 'Token inválido' });
            }
        }

        const piso = await Pisos.findById(pisoId).lean();

        if (!piso) {
            return res.status(404).json({ message: "Piso not found" });
        }

        const location = await Location.findOne({ pisoRef: piso._id }).select('-_id -views -__v -pisoRef -country_code -housenumber -street -country -postcode -district -lon -lat -result_type -suburb -formatted ').lean();
        const services = await PisoServices.findOne({ pisoRef: piso._id }).select('-_id -views -__v -pisoRef').lean();
        const pisoMedias = await PisoMedias.find({ pisoRef: piso._id }).select('-_id -views -__v -pisoRef').lean();

        let isFavourite = false;

        if (userId) {
            const fav = await PisoFavourites.findOne({
                pisoRef: piso._id,
                userRef: userId
            });
            isFavourite = !!fav;
        }

        const pisoWithDetails = { ...piso, location, services, pisoMedias, isFavourite };
        res.status(200).json({ message: pisoWithDetails });

    } catch (error) {
        res.status(500).json({ message: 'Error retrieving piso', error });
    }
};

// DELETE ALL PISOS
const deleteAllPiso = async (req: Request, res: Response) => {
    try {
        await Pisos.deleteMany();
        res.status(200).json({ message: 'All pisos deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting pisos', error });
    }
}

// DELETE BY ID
const deletePisoById = async (req: Request, res: Response) => {
    const { pisoId } = req.params;
    try {
        const deletedPiso = await Pisos.findByIdAndDelete(pisoId);
        if (!deletedPiso) {
            return res.status(404).json({ message: 'Piso no encontrado' });
        }
        res.status(200).json({ message: 'Piso eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar piso:', error);
        res.status(500).json({ message: 'Error eliminando el piso', error });
    }
};


// MAKE A PISO FAVOURITE
const makeFavourite = async (req: Request, res: Response) => {
    try {
        const token = req.header('Authorization');
        if (!token) {
            return res.status(400).json({ message: 'Token must be provided' });
        }
        const userId = await getIdFromToken(token);
        const { pisoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(pisoId)) {
            return res.status(400).json({ message: 'Invalid pisoId format' });
        }
        const piso = await Pisos.findById(pisoId).lean();
        if (!piso) {
            return res.status(404).json({ message: 'Piso not found' });
        }
        // Verificamos si ya existe el favorito
        const alreadyExists = await PisoFavourites.findOne({
            userRef: userId,
            pisoRef: pisoId
        });
        if (alreadyExists) {
            return res.status(200).json({ message: 'Piso is already marked as favourite' });
        } else {
            // Creamos la relación favorita
            const favourite = new PisoFavourites({
                userRef: userId,
                pisoRef: pisoId
            });
            await favourite.save();
            return res.status(201).json({ message: 'Piso marked as favourite', favourite });
        }
    } catch (error) {
        console.error('Error making favourite:', error);
        return res.status(500).json({ message: 'Internal server error', error });
    }
};

// REMOVE A PISO FROM FAVOURITES
const removeFavourite = async (req: Request, res: Response) => {
    try {
        const token = req.header('Authorization');
        if (!token) {
            return res.status(400).json({ message: 'Token must be provided' });
        }
        const userId = await getIdFromToken(token);
        const { pisoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(pisoId)) {
            return res.status(400).json({ message: 'Invalid pisoId format' });
        }
        const deleted = await PisoFavourites.findOneAndDelete({
            userRef: userId,
            pisoRef: pisoId
        });
        if (!deleted) {
            return res.status(404).json({ message: 'Favourite not found' });
        }
        return res.status(200).json({ message: 'Piso removed from favourites' });
    } catch (error) {
        console.error('Error removing favourite:', error);
        return res.status(500).json({ message: 'Internal server error', error });
    }
};

// GET ALL USER FAVOURITE PISOS
const getUserFavourites = async (req: Request, res: Response) => {
    try {
        const token = req.header('Authorization');
        if (!token) {
            return res.status(400).json({ message: 'Token must be provided' });
        }

        let userId: string;
        try {
            userId = await getIdFromToken(token);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        // Obtener solo los IDs de los pisos favoritos del usuario
        const favouriteRefs = await PisoFavourites.find({ userRef: userId })
            .select('pisoRef')
            .lean() as { pisoRef: mongoose.Types.ObjectId }[];

        const pisoIds = favouriteRefs.map((fav) => fav.pisoRef);

        // Buscar los pisos favoritos con detalles
        const pisos = await Pisos.find({ _id: { $in: pisoIds }, hidden: { $ne: true } })
            .select('-__v')
            .lean();

        const pisosWithDetails = await Promise.all(
            pisos.map(async (piso: any) => {
                const location = await Location.findOne({ pisoRef: piso._id })
                    .select(
                        '-_id -views -__v -pisoRef -country_code -housenumber -street -country -postcode -state -district -city -county -lon -lat -result_type -suburb -formatted '
                    )
                    .lean();

                const services = await PisoServices.findOne({ pisoRef: piso._id })
                    .select('-_id -views -__v -pisoRef')
                    .lean();

                const pisoMedias = await PisoMedias.find({ pisoRef: piso._id })
                    .select('-_id -views -__v -pisoRef')
                    .lean();

                return { ...piso, location, services, pisoMedias, isFavourite: true };
            })
        );
        return res.status(200).json({ message: pisosWithDetails });
    } catch (error) {
        console.error('Error retrieving favourites:', error);
        return res.status(500).json({ message: 'Internal server error', error });
    }
};

// HIDE A PISO BUT NOT DELETING IT
const hidePiso = async (req: Request, res: Response) => {
    try {
        const { pisoId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(pisoId)) {
            return res.status(400).json({ message: "Invalid pisoId format" });
        }
        const token = req.header('Authorization');
        let userId: string | null = null;
        if (token) {
            try {
                userId = await getIdFromToken(token);
            } catch (err) {
                return res.status(401).json({ message: 'Token inválido' });
            }
        }
        const piso = await Pisos.findById(pisoId);
        if (!piso) {
            return res.status(404).json({ message: "Piso not found" });
        }
        let message = ""
        if (piso.hidden) {
            piso.hidden = false
            message = "Piso has been made visible"
        } else {
            piso.hidden = true
            message = "Piso has been hidden"
        }
        piso.save()
        res.status(200).json({ message: message });

    } catch (error) {
        res.status(500).json({ message: 'Error retrieving piso', error });
    }
};

// VERIFICAR SI UN PISO ES FAVORITO
const isPisoFavorite = async (req: Request, res: Response) => {
    try {
        const { pisoId } = req.params; // Asumiendo que el userId y apartmentId se pasan como parámetros
        const token = req.header('Authorization');
        if (!token) {
            return res.status(400).json({ message: 'Token must be provided' });
        }

        let userId: string;
        try {
            userId = await getIdFromToken(token);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        const ObjectId = require('mongodb').ObjectId;
        // Verificar si existe una relación de favorito entre el usuario y el piso
        const favorite = await PisoFavourites.findOne({ userRef: new ObjectId(userId), pisoRef: new ObjectId(pisoId) });
        // Si existe, es un piso favorito, de lo contrario, no lo es
        if (favorite) {
            return res.json({ isFavorite: true });
        }
        return res.json({ isFavorite: false });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al verificar si el piso es favorito' });
    }
};

// VERIFICAR SI UN PISO ES VISIBLE 
export const isPisoVisible = async (req: Request, res: Response) => {
    try {
        const { pisoId } = req.params; // Asumiendo que el apartmentId se pasa como parámetro

        // Buscar el piso en la base de datos
        const piso = await Pisos.findById(pisoId);

        // Si el piso existe y está marcado como visible, devolver true, de lo contrario, devolver false
        if (piso.hidden) {
            return res.status(200).json({ isVisible: piso.hidden });
        } else {
            return res.status(200).json({ isVisible: piso.hidden });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al verificar si el piso es visible' });
    }
};

// MODIFY PRICE PISO ENDPOINT
export const modifyPisoPrice = async (req: Request, res: Response) => {
    const pisoId = req.params.pisoId;

    // Verificar si el id del piso es válido
    if (!pisoId) {
        return res.status(400).json({ message: "Piso ID is required" });
    }

    // Validar que el precio es un número
    if (req.body.price && typeof req.body.price !== 'number') {
        return res.status(400).json({ message: "Price must be a number" });
    }

    // Find the piso by primary key
    try {
        const piso = await Pisos.findById(pisoId);

        if (!piso) {
            return res.status(404).json({ message: "Piso not found" });
        }

        // Actualizar el precio del piso
        if (req.body.price !== undefined) {
            piso.price = req.body.price; // Asignar el nuevo precio

            // Guardar el piso actualizado
            const updatedPiso = await piso.save(); // Usar `save()` para persistir cambios

            return res.status(200).json({ message: 'Piso price updated successfully', piso: updatedPiso });
        } else {
            return res.status(400).json({ message: "Price is required" });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal Server Error", error: error });
    }
};

// MODIFY NAME AND DESCRIPTION PISO ENDPOINT
export const modifyPisoNameDescription = async (req: Request, res: Response) => {
    const pisoId = req.params.pisoId;

    // Verificar si el ID del piso es válido
    if (!pisoId) {
        return res.status(400).json({ message: "Piso ID is required" });
    }

    const { name, description } = req.body;

    // Verificar que al menos uno de los campos esté presente
    if (!name && !description) {
        return res.status(400).json({ message: "Name or description must be provided" });
    }

    // Validar que los campos sean del tipo correcto
    if (name && typeof name !== 'string') {
        return res.status(400).json({ message: "Name must be a valid string" });
    }

    if (description && typeof description !== 'string') {
        return res.status(400).json({ message: "Description must be a string" });
    }

    try {
        // Buscar el piso por su ID
        const piso = await Pisos.findById(pisoId);

        if (!piso) {
            return res.status(404).json({ message: "Piso not found" });
        }

        // Actualizar solo los campos proporcionados
        if (name) piso.name = name;
        if (description) piso.description = description;

        // Guardar el piso actualizado
        const updatedPiso = await piso.save();

        return res.status(200).json({ message: 'Piso updated successfully', piso: updatedPiso });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal Server Error", error: error });
    }
};


module.exports = {
    createPiso,
    getPisos,
    deleteAllPiso,
    getPisoById,
    makeFavourite,
    removeFavourite,
    getUserFavourites,
    deletePisoById,
    hidePiso,
    isPisoFavorite,
    isPisoVisible,
    modifyPisoPrice,
    modifyPisoNameDescription
}
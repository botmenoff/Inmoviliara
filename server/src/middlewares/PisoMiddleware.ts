import { Request, Response, NextFunction } from "express";
const Pisos = require('../models/Pisos');
const Joi = require('joi');

const checkPisoCreation = async (req: Request, res: Response, next: NextFunction) => {
    // Check the required fields with joi
    const PisoSchema = Joi.object({
        // General params
        name: Joi.string()
            .trim()
            .required(),
        description: Joi.string()
            .trim()
            .required(),
        price: Joi.number()
            .positive()
            .required(),
        squareMeters: Joi.number()
            .positive()
            .required(),
        sqareMetersParcel: Joi.number()
            .positive(),
        numberOfRooms: Joi.number()
            .integer()
            .min(1)
            .required(),
        numberOfBathrooms: Joi.number()
            .integer()
            .min(1)
            .required(),
        pisoType: Joi.string()
            .valid("casa", "piso")
            .required(),
        pisoMonatary: Joi.string()
            .valid("comprar", "alquilar")
            .required(),
        groupLocation: Joi.string()
            .valid('valles', 'barcelones', 'emporda')
            .required(),
        // Location Params
        houseNumber: Joi.string()
            .alphanum(),
        street: Joi.string()
            .required(),
        postalCode: Joi.string()
            .alphanum()
            .required(),
        city: Joi.string()
            .required(),
        state: Joi.string()
            .required(),
        country: Joi.string()
            .required(),
        // Services
        wifi: Joi.boolean(),
        tv: Joi.boolean(),
        cocina: Joi.boolean(),
        galeria: Joi.boolean(),
        garaje: Joi.boolean(),
        piscina: Joi.boolean(),
        aireAcondicionado: Joi.boolean(),
        calefaccion: Joi.boolean(),
        terraza: Joi.boolean(),
        balcon: Joi.boolean(),
        jardin: Joi.boolean(),
        terreno: Joi.boolean()
    });
    const user = req.body;
    const { error } = PisoSchema.validate(user);
    if (error) {
        res.status(400).json({ 'Bad request': error.details });
    } else {
        next();
    }
}


module.exports = {
    checkPisoCreation
}
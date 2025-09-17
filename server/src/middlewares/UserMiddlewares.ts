import { Request, Response, NextFunction } from "express";
const User = require('../models/Users');
const Joi = require('joi');
const jwt = require('jsonwebtoken');

// Middleware to check if the register user data is correct
const checkUserRegister = async (req: Request, res: Response, next: NextFunction) => {
    // Check the required fields with joi
    const UserSchema = Joi.object({
        // Minimum 2 characters maximum 30
        userName: Joi.string()
            .alphanum()
            .min(3)
            .max(30)
            .required(),

        email: Joi.string()
            .email()
            .required(),
        /*
            - 1 Mays letter.
            - 1 digit.
            - 1 special character!@#\$%\^&\*.
            - 8 digits minimum.
        */
        password: Joi.string()
            .pattern(/^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/)
            .required(),
        passwordConfirmation: Joi.ref('password'),
        phone: Joi.string()
            .pattern(/^\+34\d{9}$/)
            .required()
    });
    const user = req.body;
    const { error } = UserSchema.validate(user);
    if (error) {
        res.status(400).json({ 'Bad request': error.details });
    } else {
        // Check if the userName already exists
        const userNameExist = await User.findOne({ userName: req.body.userName });
        if (userNameExist) return res.status(400).json({ message: 'userName already exists' });
        // Check if the email already exists
        const emailExist = await User.findOne({ email: req.body.email });
        if (emailExist) return res.status(400).json({ message: 'Email already exists' });
        // Check if the phone already exists
        const phoneExist = await User.findOne({ phone: req.body.phone });
        if (phoneExist) return res.status(400).json({ message: 'Phone already exists' });
        next();
    }
}

// Middlewware to check if the user is an admin
const checkAdmin = async (req: Request, res: Response, next: NextFunction) => {
    // Get the token
    const token = req.header('Authorization');
    if (token == undefined) {
        return res.status(400).json({ message: 'Token must be provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        // Check if the user is an admin
        const user = await User.findById(decoded._id);
        if (!user.isAdmin) return res.status(403).json({ message: 'You are not an Admin' });
    } catch (error) {
        return res.status(500).json({ message: 'Unexpected error with the token', error: error });
    }
    next();
}

// Middleware to check if the user is logged in#
const checkLoggedIn = async (req: Request, res: Response, next: NextFunction) => {
    // Get the token
    const token = req.header('auth-token');
    if (!token) return res.status(401).json({ message: 'You are not logged in' });
    // Check if the token is valid
    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        // Check if the user exists
        const user = await User.findById(decoded._id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        next();
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
}

module.exports = {
    checkUserRegister,
    checkAdmin,
    checkLoggedIn
}
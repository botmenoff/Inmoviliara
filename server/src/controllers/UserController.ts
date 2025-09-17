const User = require('../models/Users');
import { Request, Response } from 'express';
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')
const { hashPassword } = require('../services/UserServices');
import dotenv from 'dotenv';
dotenv.config(); // Load the .env variables
const emailServices = require('../services/EmailServices');
const { getIdFromToken } = require('../services/UserServices');

// LOGIN
const login = async (req: Request, res: Response) => {
    if (req.body.email === undefined) { return res.status(400).json({ message: 'Email is required' }) }
    const user = await User.findOne({ email: req.body.email });
    if (!user) { return res.status(400).json({ message: 'User not found' }); }
    const savedPassword = user.password;
    if (req.body.password === undefined) { return res.status(400).json({ message: 'Password is required' }) }
    const validPassword = await bcrypt.compare(req.body.password, savedPassword);
    if (!validPassword) { return res.status(400).json({ message: 'Invalid password' }); }
    try {
        if (user.isVerified === false) {
            return res.status(400).json({ message: 'Please verify your email' });
        }
        const token = jwt.sign({ _id: user._id }, process.env.TOKEN_SECRET, { expiresIn: 60 * 60 * 24 /*24 Hours*/ });
        return res.header('auth-token', token).json({ message: 'Logged in', token: token });
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
}

//REGISTER
const register = async (req: Request, res: Response) => {
    const hashedPassword = await hashPassword(req.body.password);
    // Build the user
    const user = new User({
        userName: req.body.userName,
        email: req.body.email,
        password: hashedPassword,
        profilePicture: "https://ui-avatars.com/api/?name=" + req.body.userName + "&background=random",
        phone: req.body.phone
    });
    // Try to save the user
    try {
        const newUser = await user.save();
        const { password, _id, isAdmin, isVerified, __v, ...userWithoutPassword } = newUser.toObject();
        // Create a token
        const token = jwt.sign({ _id: newUser._id }, process.env.TOKEN_SECRET, { expiresIn: 60 * 60 * 24 /*24 Hours*/ });
        // Send verification email
        emailServices.registerEmail(user.email, user.userName, token).catch(console.error);
        return res.status(201).json(userWithoutPassword);
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
}

// GET ALL USERS
const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find().select('-password -_id -__v -isVerified -isAdmin');
        return res.status(200).json(users);
    } catch (error: any) {
        return res.status(500).json({ message: error.message });
    }
}

// GET USER BY TOKEN
const getUserByToken = async (req: Request, res: Response) => {
    try {
        const token = req.params.token;
        if (!token) {
            return res.status(401).json({ message: "Token no proporcionado" });
        }
        // Verificamos y decodificamos el token
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET!) as { _id: string };
        // Buscamos al usuario en la base de datos por su _id
        const user = await User.findById(decoded._id).select('-password -_id -__v -isVerified');
        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        return res.status(200).json(user);
    } catch (error: any) {
        return res.status(500).json({ message: error.message });
    }
};

// DELETE ALL USERS
const deleteAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.deleteMany();
        return res.status(200).json(users);
    } catch (error: any) {
        return res.status(500).json({ message: error.message });
    }
}

// VERIFY EMAIL
const verifyEmail = async (req: Request, res: Response) => {
    try {
        const authorizationHeader = req.headers['authorization'];
        console.log(authorizationHeader);
        if (authorizationHeader === undefined) {
            return res.status(400).json({ error: "No header provided" });
        }

        const userId = await getIdFromToken(authorizationHeader);
        const user = await User.findById(userId);
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }
        user.isVerified = true;
        await user.save();
        return res.status(200).json({ message: 'Email verified' });
    } catch (error: any) {
        return res.status(400).json({ error: error.message });
    }
}

// MAKE USER ADMIN
const grantAdmin = async (req: Request, res: Response) => {
    const token = req.header('Authorization');
    console.log(token);
    
    if (token == undefined) {
        return res.status(400).json({ message: 'Token must be provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        // Check if the user is an admin
        const user = await User.findById(decoded._id);
        console.log(user);
        
        if (!user.isAdmin) {
            user.isAdmin = true
            await user.save()
            return res.status(200).json({ message: user });
        } else {
            return res.status(400).json({ message: 'User already an admin' });
        }
    } catch (error) {
        return res.status(500).json({ message: 'Unexpected error' });
    }
}

module.exports = {
    getAllUsers,
    register,
    login,
    getUserByToken,
    deleteAllUsers,
    verifyEmail,
    grantAdmin
}
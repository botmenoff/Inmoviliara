import multer from 'multer';
import path from 'path';
import fs from 'fs-extra';
import mongoose from "mongoose";
import { Request, Response } from 'express';
const PisoMedia = require('../models/PisoMedias');
const Piso = require('../models/Pisos');

// CONFIGURACION DE GUARDADO
const storage = (fileType: string) => multer.diskStorage({
    destination: async (req: Request, file: Express.Multer.File, cb) => {
        try {
            const { pisoId } = req.params;
            if (!pisoId) {
                return cb(new Error('pisoId is required'), '');
            }

            // Create the folder for pisoId and fileType (images or videos)
            const dir = path.join(__dirname, '../../uploads/pisos', pisoId, fileType); // Folder path based on pisoId and fileType

            // Ensure that the directory exists or create it
            await fs.ensureDir(dir);
            cb(null, dir);
        } catch (error: any) {
            cb(error, '');
        }
    },
    filename: (req: Request, file: Express.Multer.File, cb) => {
        const randomFileName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`; // Generate a random filename
        cb(null, randomFileName);
    }
});

// MIDDLEWARE PARA SUBIR FOTOS Y IMAGENES
const upload = (fileType: string) => multer({ storage: storage(fileType), limits: { fileSize: 50 * 1024 * 1024 } });

// CONTROLLER PARA SUBIR FOTOS Y VIDEOS
const uploadPhoto = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { pisoId } = req.params;

        if (!pisoId) {
            return res.status(400).json({ message: 'pisoId is required' });
        }

        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Validate the file type
        const allowedImageTypes = ['image/jpeg', 'image/png'];
        const allowedVideoTypes = ['video/mp4', 'video/webm'];

        const isImage = allowedImageTypes.includes(req.file.mimetype);
        const isVideo = allowedVideoTypes.includes(req.file.mimetype);

        if (!isImage && !isVideo) {
            return res.status(400).json({ message: 'Invalid file type. Only images and videos are allowed.' });
        }

        // Determina el tipo de carpeta
        const fileTypeFolder = isImage ? 'imagenes' : 'videos';

        // Save the media file information to the database
        const newMedia = new PisoMedia({
            url: `/uploads/pisos/${pisoId}/${fileTypeFolder}/${req.file.filename}`,
            mediaType: isImage ? 'photo' : 'video',
            views: 0,
            pisoRef: pisoId
        });

        await newMedia.save();

        return res.status(201).json({ message: 'File uploaded successfully', media: newMedia });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Unexpected error', error: error });
    }
};

// GET ALL THE MEDIA OF A PISO
const getMediaForPiso = async (req: Request, res: Response) => {
    try {
        const { pisoId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(pisoId)) {
            return res.status(400).json({ message: "Invalid pisoId format" });
        }

        const piso = await Piso.findById(pisoId);
        if (!piso) {
            return res.status(404).json({ message: "Piso not found" });
        }
        const pisoMedias = await PisoMedia.find({ pisoRef: pisoId }).select('-_id -views -__v -pisoRef');
        if (pisoMedias.length == 0) {
            return res.status(200).json({ message: "No media for this Piso" });
        }
        return res.status(200).json({ message: pisoMedias });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Unexpected error', error: error });
    }
};

export { upload, uploadPhoto, getMediaForPiso };

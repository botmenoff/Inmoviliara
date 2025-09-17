import { Request, Response, NextFunction } from 'express';
const { verifyConnection } = require('../database/conection');
const { closeConnection } = require('../database/conection')

const errorMiddleware = async (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error capturado en middleware:', err.message);

  // Realiza acciones específicas como cerrar conexiones o registrar el error
  if (verifyConnection()) {
    await closeConnection();
    console.log('Conexión a la base de datos cerrada.');
  } else {
    console.error('No hay conexión a la base de datos.');
  }

  // Enviar respuesta al cliente
  res.status(500).json({
    success: false,
    message: 'Ocurrió un error en el servidor.',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default errorMiddleware;

import { Request, Response, NextFunction } from 'express';
import { logger } from "../logger";
// import { sendNotification } from '../mail/mail';


export interface AppError extends Error {
  status?: number;
}
export const errorHandler = async ( err: AppError, req: Request, res: Response, next: NextFunction ) => {
	console.error(err);

	logger.info(err.message);

	// await sendNotification(err.message);

	res.status(err.status || 500).json({ message: err.message || 'Internal Server Error', });
};
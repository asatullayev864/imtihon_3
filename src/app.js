import { globalErrorHandle } from './error/global-error.handle.js';
import { connectDB } from './db/index.js';
import cookieParser from 'cookie-parser';
import express from 'express';
import expressWinston from 'express-winston'
import logger from './helpers/log/logger.js';
import indexRouter from './router/index.route.js';
import cors from 'cors';
import helmet from 'helmet'

export async function application(app) {
    try {
        app.use(cors({
            origin: '*'
        }));

        app.use(helmet());

        app.use(express.json());

        app.use(cookieParser());

        app.use(expressWinston.logger({
            winstonInstance: logger,
            msg: `HTTP {{req.url}} {{req.method}}`,
            meta: true
        }));

        await connectDB();

        app.use('/api', indexRouter);

        process.on('unhandledRejection', (reason, p) => {
            console.log(30000, reason);
        });

        process.on('uncaughtException', (err) => {
            console.error(err);
        });

        app.use(globalErrorHandle);
    } catch (error) {
        console.log(error);
    }
}
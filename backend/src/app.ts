import cors from 'cors';
import express, { Application } from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import openApiSpec from './docs/openapi';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import resumeRouter from './routes/resume.routes';

const app: Application = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.use('/', resumeRouter);
app.use('/api', resumeRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

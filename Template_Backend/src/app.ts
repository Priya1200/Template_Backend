import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import productsRoute from './app/products/products.route';
import { errorHandler } from './middlewares/error.middleware';
import { ApiSuccessResponse } from './utils/ApiSuccessResponse';

const app = express();

// middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// health check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json(new ApiSuccessResponse('Server is healthy', {}));
});

// routers
app.use('/api/v1/products', productsRoute);

// error handler middleware (must be at the end)
app.use(errorHandler);

export default app;

import express, { Express } from 'express'
import { PORT } from './secrets';
import rootrouter from './routes/index'
import cors from 'cors'
import credentials from './middleware/Credentials';
import { PrismaClient } from '@prisma/client';
import { erroMiddleware } from './middleware/errors';
import cookieParser from 'cookie-parser';
import corsOptions from './config/corsOptions';

//Initialize express
const app: Express = express();


//Initialize DB
export const prismaClient = new PrismaClient({
    log: ['query']
})

// Handle options credentials check - before CORS!
// and fetch cookies credentials requirement
app.use(credentials);

//Applying Cors
app.use(cors(corsOptions))

// built-in middleware to handle urlencoded form data
app.use(express.urlencoded({ extended: false }));

app.use(express.json());

//cookie parser
app.use(cookieParser())

app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

//route handler
app.use('/api', rootrouter)

app.use(erroMiddleware);

app.listen(PORT, () => {
    console.log("Server started on Port", PORT);
})
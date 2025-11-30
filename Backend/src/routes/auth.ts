import { Router } from "express";
import { signup, login, me, logout } from "../controllers/auth";
import { errorHandler } from "../error-handler";
import { authMiddleware } from "../middleware/auth";

//Authentication Route
const authRoutes: Router = Router();

//use signup controller
authRoutes.post('/signup', errorHandler(signup))
authRoutes.post('/login', errorHandler(login))
authRoutes.post('/logout', errorHandler(logout))


authRoutes.get('/me', [authMiddleware], errorHandler(me) )


export default authRoutes
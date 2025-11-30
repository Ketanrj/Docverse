import { Router } from "express";
import { errorHandler } from "../error-handler";
import refreshToken from "../controllers/refreshToken";

//Authentication Route
const refreshRoutes: Router = Router();

//use signup controller
refreshRoutes.get('', errorHandler(refreshToken))


export default refreshRoutes
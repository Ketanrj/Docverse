import { Router } from "express";
import authRoutes from "./auth";
import docRoutes  from "./doc";
import refreshRoutes from "./refresh";


const rootrouter = Router();

rootrouter.use('/auth', authRoutes)
rootrouter.use('/refresh', refreshRoutes)
rootrouter.use('/docs', docRoutes)

export default rootrouter;
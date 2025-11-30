import { Router } from "express";
import { errorHandler } from "../error-handler";
import { getDocbyId, listDocs, updateDocs, deleteDocs, createDocs } from "../controllers/docs"
import { authMiddleware } from "../middleware/auth";



const docRoutes: Router = Router();

//List all the docs of the user
docRoutes.get('/doc', [authMiddleware], errorHandler(listDocs))

//create new doc
docRoutes.post('/doc', [authMiddleware], errorHandler(createDocs))

docRoutes.put('/doc/:id', [authMiddleware], errorHandler(updateDocs))
docRoutes.delete('/doc/:id', [authMiddleware], errorHandler(deleteDocs))
docRoutes.get('/doc/:id', [authMiddleware], errorHandler(getDocbyId))

export default docRoutes



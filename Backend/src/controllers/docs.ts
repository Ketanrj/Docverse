import { Request, Response, NextFunction } from "express"
import { prismaClient } from '../server'
import { BadRequest } from "../exceptions/BadRequest"
import { customErrorCodes } from "../exceptions/root"
import { NotfoundException } from "../exceptions/notfound"


export const listDocs = async (req: Request, res: Response) => {
    const user = req.user;
    if (!user?.id) {
        throw new BadRequest("User not authenticated", customErrorCodes.UNAUTHORIZED_USER, 401);
    }
    const userWithDocs = await prismaClient.user.findUnique({
        where: { id: user.id },
        include: {
            documents: true, // fetch all documents linked to this user
        },
    });
    
    res.json(userWithDocs?.documents)
}


export const createDocs = async (req: Request, res: Response) => {
    const user = req.user;
    if (!user?.id) {
        throw new BadRequest("User not authenticated", customErrorCodes.UNAUTHORIZED_USER, 401);
    }
    const { title, content } = req.body;
    let doc = await prismaClient.document.findFirst({ where: { title: title } })
    if (doc) {
        throw new BadRequest("Document with the title already exist", customErrorCodes.DOCUMENT_WITH_TITLE_ALREADY_EXIST, 400);
    }
    doc = await prismaClient.document.create({
        data: {
            title: title,
            ownerId: user.id,
            content: content
        },
    });
    res.json(doc);
}

export const updateDocs = async (req: Request, res: Response) => {
    const user = req.user;
    if (!user?.id) {
        throw new BadRequest("User not authenticated", customErrorCodes.UNAUTHORIZED_USER, 401);
    }
    const { id } = req.params;
    const { title, content } = req.body;
    let doc = await prismaClient.document.update({
        where: { id: id },
        data: {
            title: title,
            content: content,
        }
    })
    res.json(doc);
}

export const deleteDocs = async (req: Request, res: Response) => {
    const user = req.user;
    if (!user?.id) {
        throw new BadRequest("User not authenticated", customErrorCodes.UNAUTHORIZED_USER, 401);
    }
    const { id } = req.params;
    await prismaClient.document.delete({
        where: { id: id }
    })
    res.json('Document Deleted');

}

export const getDocbyId = async (req: Request, res: Response) => {
    const user = req.user;
    if (!user?.id) {
        throw new BadRequest("User not authenticated", customErrorCodes.UNAUTHORIZED_USER, 401);
    }
    const { id } = req.params;
    let doc = await prismaClient.document.findFirst({ where: { id: id } })
    if (!doc) {
        throw new NotfoundException('Document does not exist', customErrorCodes.DOCUMENT_NOT_FOUND)
    }
    res.json(doc);
}


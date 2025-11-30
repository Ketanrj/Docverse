import { HttpExceptions } from "../exceptions/root";
import { NextFunction, Request, Response } from "express";

export const erroMiddleware = (error : HttpExceptions, req: Request, res: Response, next : NextFunction) => {
    res.status(error.statusCode).json({
        message : error.message,
        customErrorCodes: error.errorCode,
        error
    })
}
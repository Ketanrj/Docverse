import { NextFunction, Request, Response } from "express"
import { customErrorCodes, HttpExceptions } from "./exceptions/root";
import { Unauthorized } from "./exceptions/Unauthorized";
import { InternalException } from './exceptions/Internal'
import { UnprocessableEntity } from "./exceptions/validation";
import * as jwt from "jsonwebtoken";
import * as z from 'zod'

 

//Higher order function (Controller Wrapper)
export const errorHandler = (method : Function) => {
    return async (req : Request, res: Response, next: NextFunction ) => {
        try {
            await method(req, res, next);
        } catch (error) {
            let exception : HttpExceptions;
            if(error instanceof HttpExceptions){
                exception = error;
            }else if(error instanceof z.ZodError){
                exception = new UnprocessableEntity(error, "Validation failed", customErrorCodes.INVALID_INPUT)
            }else if (error instanceof jwt.TokenExpiredError) {
                exception = new Unauthorized('Refresh token expired', customErrorCodes.REFRESH_TOKEN_EXPIRED, 401);
            } else if (error instanceof jwt.JsonWebTokenError) {
                exception = new Unauthorized('Invalid refresh token', customErrorCodes.INVALID_REFRESH_TOKEN, 401);
            }
            else{
                exception = new InternalException('Something went Wrong', customErrorCodes.INTERNAL_SERVER_ERROR, 500, error)
            }
            next(exception);
        }
    }
}


// Its is a wrapper function that wraps a function and enables code reusability.
import { customErrorCodes, HttpExceptions } from "./root";
import * as z from 'zod'

export class UnprocessableEntity extends HttpExceptions{
    constructor(error: z.ZodError, message: string, errorCode: customErrorCodes){
        super(message, errorCode, 422, error.issues);
    }
}
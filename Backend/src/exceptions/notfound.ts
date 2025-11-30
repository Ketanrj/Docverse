import { customErrorCodes, HttpExceptions } from "./root";

export class NotfoundException extends HttpExceptions{
    constructor(message: string, errorCode: customErrorCodes, error?: any ){
        super(message, errorCode,404, error)
    }
}
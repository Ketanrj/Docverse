import { customErrorCodes, HttpExceptions } from "./root";

export class InternalException extends HttpExceptions{
    constructor(message: string, errorCode : customErrorCodes, statusCode : number, error : any){
        super(message, errorCode, statusCode, error);
    }
}
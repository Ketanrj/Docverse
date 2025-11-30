import { customErrorCodes, HttpExceptions } from "./root";

export class Unauthorized extends HttpExceptions{
    constructor(message: string, errorCode: customErrorCodes, statusCode: number, error?: null){
        super(message, errorCode, statusCode, error ?? null);
    }
}

export class Forbidden extends HttpExceptions{
    constructor(message: string, errorCode: customErrorCodes, statusCode: number, error?: null){
        super(message, errorCode, statusCode, error ?? null);
    }
}
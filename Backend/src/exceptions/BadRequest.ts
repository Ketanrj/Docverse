import { customErrorCodes, HttpExceptions } from "./root";

export class BadRequest extends HttpExceptions {
    statusCode: number = 400;
    constructor(message: string, customerrorCode: customErrorCodes, statusCode?: number,  error?: any) {
        super(message, customerrorCode, statusCode ?? 400, error);
    }
}
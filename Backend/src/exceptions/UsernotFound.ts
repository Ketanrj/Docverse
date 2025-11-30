import { customErrorCodes, HttpExceptions } from "./root";

export class UsernotFound extends HttpExceptions {
    constructor(message: string, erroCode: customErrorCodes, statusCode: number, error? : any){
        super(message, erroCode, statusCode, error)
    }
}
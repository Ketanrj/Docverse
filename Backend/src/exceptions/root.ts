export class HttpExceptions extends Error {
    message: string;
    statusCode: number ;
    errorCode: customErrorCodes;
    error: any;

    constructor(message : string, errorCode: customErrorCodes, statusCode: number ,  error : any){
        //Passing Error Message Error
        super(message)
        this.message = message
        this.errorCode = errorCode
        this.statusCode = statusCode
        this.error = error
    }
}

export enum customErrorCodes {
    User_Does_Not_Found = 1001, 
    User_Already_Exist = 1002,
    Password_Incorrect = 1003,
    UNAUTHORIZED_USER=1004,
    INVALID_INPUT = 2001,
    REQUEST_FORBIDDEN=6003,
    DOCUMENT_WITH_TITLE_ALREADY_EXIST = 3001,
    DOCUMENT_NOT_FOUND=3002,
    INTERNAL_SERVER_ERROR= 9000,
    REFRESH_TOKEN_EXPIRED=8888,
    INVALID_REFRESH_TOKEN=8080,

}

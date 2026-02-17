import { STATUSCODE } from "../constants/statusCodes.js";

export class UNAUTHORIZED_ERROR extends Error{
    public statusCode : number = STATUSCODE?.UNAUTHORIZED

    constructor(errorMessage:string){
        super(errorMessage)
        Error.captureStackTrace(this,this.constructor);
    }
}
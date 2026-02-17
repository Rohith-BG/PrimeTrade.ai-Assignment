import { STATUSCODE } from "../constants/statusCodes.js";

export class VALIDATION_ERROR extends Error{
    public statusCode : number = STATUSCODE?.BAD_REQUEST

    constructor(message:string){
        super(message)
        Error.captureStackTrace(this,this.constructor);
    }
}
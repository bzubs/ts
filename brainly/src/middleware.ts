import type { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "./config.js";
import jwt from "jsonwebtoken"


export interface AuthReq extends Request {
    userId? : string
}

export const handleUser = (req: AuthReq, res: Response, next: NextFunction) => {

    const header = req.get("authorization");

    if(!header) {
        return res.status(403).json({message : "No token provided"});
    }

    const token = header.split(" ")[0]

    const decoded = jwt.verify(token, JWT_SECRET) as {id: string}


    if(decoded){
        req.userId = decoded.id;
        next();
    }
    else {
        return res.status(403).json({message : "User not found"});
    }

}
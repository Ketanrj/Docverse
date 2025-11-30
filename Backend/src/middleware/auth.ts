import { NextFunction, Request, Response } from "express";
import { Unauthorized, Forbidden } from "../exceptions/Unauthorized";
import { customErrorCodes } from "../exceptions/root";
import * as jwt from "jsonwebtoken";
import { ACCESS_TOKEN_SECRET } from "../secrets";
import { prismaClient } from "../server";
import { User } from "@prisma/client";

interface JWTPayload {
    userId: string;
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    // 1. Extract the token from the header
    const accessToken = req.headers.authorization;
    // 2. Token not present throw error
    if (!accessToken) {
        next(new Unauthorized('Unauthorized', customErrorCodes.UNAUTHORIZED_USER, 401));
    }
        try {
            // 3. Verify the token if it is present
            const payload = jwt.verify(accessToken!.toString(), ACCESS_TOKEN_SECRET) as JWTPayload
            // 4. Now get the user (user_Id) FROM THE PAYLOAD
            const foundUser = await prismaClient.user.findFirst({ where: { id: payload.userId } })
            if (!foundUser) {
                next(new Unauthorized('Unauthorized', customErrorCodes.UNAUTHORIZED_USER, 401));
                return;
            }
            const user :User = foundUser;
            req.user = user
            return next();
        }

        // 5. Attach the user to current request object
        catch (error) {
            next(new Forbidden('Forbidden', customErrorCodes.REQUEST_FORBIDDEN, 403));
        }
}
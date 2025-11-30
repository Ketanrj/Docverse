import * as jwt from "jsonwebtoken";
import { REFRESH_TOKEN_SECRET, ACCESS_TOKEN_SECRET } from "../secrets";
import { Request, Response } from "express";
import { Forbidden, Unauthorized } from "../exceptions/Unauthorized";
import { customErrorCodes } from "../exceptions/root";
import { prismaClient } from "../server";




const refreshToken = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken || req.cookies.jwt; // Directly access the cookie value
    console.log('Refresh Token', refreshToken);
    if (!refreshToken) { // Check if the cookie value exists
        throw new Unauthorized("Unauthorized", customErrorCodes.UNAUTHORIZED_USER, 401);
    }

    const user = await prismaClient.user.findFirst({ where: { refreshToken: refreshToken } })
    if (!user) {
        throw new Forbidden('Forbidden', customErrorCodes.REQUEST_FORBIDDEN, 403)
    }

    const payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET) as jwt.JwtPayload

    if (payload.userId !== user.id) {
        throw new Unauthorized('Unauthorized', customErrorCodes.UNAUTHORIZED_USER, 401)
    }

    const accessToken = jwt.sign({ userId: user.id, }, ACCESS_TOKEN_SECRET, { expiresIn: '30s' })

    return res.json({ accessToken })
}


export default refreshToken;
import { prismaClient } from '../server'
import { Request, Response } from 'express'
import { hashSync, compareSync } from 'bcrypt'
import * as jwt from 'jsonwebtoken'
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from '../secrets'
import { BadRequest } from '../exceptions/BadRequest'
import { customErrorCodes } from '../exceptions/root'
import { SignUpSchema, loginSchema } from '../schema/users'
import { UsernotFound } from '../exceptions/UsernotFound'
import { Unauthorized } from '../exceptions/Unauthorized'



export const signup = async (req: Request, res: Response) => {
    const { name, email, password } = SignUpSchema.parse(req.body);
    let user = await prismaClient.user.findFirst({ where: { email: email } })
    if (user) {
        throw new BadRequest("User Already Exist", customErrorCodes.User_Already_Exist, 400);
    }
    user = await prismaClient.user.create({
        data: {
            name,
            email,
            password: hashSync(password, 10)
        }
    })
    res.json(user)
}




export const login = async (req: Request, res: Response) => {
    const { email, password } = loginSchema.parse(req.body);
    const user: any = await prismaClient.user.findFirst({ where: { email: email } })
    if (!user) {
        throw new UsernotFound('User Does Not Exists', customErrorCodes.User_Does_Not_Found, 404)
    }
    //bcrypt compare sync
    if (!compareSync(password, user.password)) {
        throw new BadRequest("Password is Invalid", customErrorCodes.Password_Incorrect);
    }

    const accessToken = jwt.sign({ userId: user.id, }, ACCESS_TOKEN_SECRET, { expiresIn: '30s' })
    const refreshToken = jwt.sign({ userId: user.id, }, REFRESH_TOKEN_SECRET, { expiresIn: '1d' })

    await prismaClient.user.update({
        where: { id: user.id },
        data: { refreshToken: refreshToken },
    })

    console.log(user.id, refreshToken);

    //http only cookie
    res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true, sameSite: 'none', maxAge: 24 * 60 * 60 * 1000 })

    res.json({accessToken})
}


export const logout = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken
    if (!refreshToken) {
        throw new Unauthorized("Unauthorized", customErrorCodes.UNAUTHORIZED_USER, 401);
    }

    const user = await prismaClient.user.findFirst({ where: { refreshToken: refreshToken } })
    if (!user) {
        return res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict', secure: true});
    }

    //delete the token
    const deleteRefreshToken = await prismaClient.user.update(({
        where: { id: user.id },
        data: { refreshToken: null },
    }));

    res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict'})
    
    if (deleteRefreshToken) {
        return res.json({message: `${user.name} logged out Successfully!`})
    }
}


export const me = (req: Request, res: Response) => {
    const user = req.user;
    if (!user) {
        throw new Error('User not found');
    }
    const response = {
        name: user.name,
        email: user.email,
    }
    res.json(response);
}
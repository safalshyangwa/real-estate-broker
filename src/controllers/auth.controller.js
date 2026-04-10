import prisma from "../config/prisma.js";
import { hashPassword, comparePassword,  } from "../utils/bcrypt.utils.js";

import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/Asynchandler.js";
import ApiResonse from "../utils/ApiResponse.js";

export const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new ApiError(400, 'User with this email already exists');
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
        data: {
            username,
            email,
            password: hashedPassword,
        }
    });
    

    res.status(201).json(new ApiResonse(true,  {
        id: user.id,
        name: user.name,
        email: user.email,
        password:user.password
    },'User registered successfully'));
});

export const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const isPasswordCorrect = await comparePassword(password, user.password);

    if (!isPasswordCorrect) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json(new ApiResonse(true, {
        token,
    },'Login successful'));
});

export const me = asyncHandler(async (req, res) => {
    const user = req.user;

    res.json(new ApiResonse(true, {
        id: user.id,
        username: user.username,
        email: user.email,
    },'User profile retrieved successfully'));
});

export const Logout = asyncHandler(async (req, res) => {
    res.clearCookie('token');
    res.json(new ApiResonse(true, 'Logout successful'));
});
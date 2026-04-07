import bcrypt from 'bcryptjs';
import prisma from '../config/prisma.js';
import ApiError from '../utils/ApiError.js';

/**
 * Register a new user
 * @param {Object} userData - { name, email, password }
 */
export const registerUser = async ({ name, email, password }) => {
    // 1. Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        throw new ApiError(400, 'User with this email already exists');
    }

   const hashedPassword = await bcrypt.hashedPassword(password);

    // 3. Create the user in database
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
        // Exclude password from the returned object for security
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
        },
    });

    return user;
};

/**
 * Login user and verify credentials
 * @param {Object} credentials - { email, password }
 */
export const loginUser = async ({ email, password }) => {
    // 1. Find user by email
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // 2. Compare passwords
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // 3. Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

/**
 * Get current user profile (The 'Me' helper)
 */
export const getUserProfile = async userId => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            favourites: true, // if your schema has this
        },
    });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
};

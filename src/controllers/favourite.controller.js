import prisma from '../config/prisma.js';
import asyncHandler  from '../utils/Asynchandler.js';
import ApiResponse  from '../utils/ApiResponse.js';
import  ApiError  from '../utils/ApiError.js';

export const addToFavourites = asyncHandler(async (req, res) => {
    const userId = req.user.id; // From authMiddleware
    const { propertyId } = req.params; // From Postman/Frontend body

    if (!propertyId) {
        throw new ApiError(400, 'Property ID is required');
    }

    const pId = Number(propertyId);

    // 1. Verify the property actually exists before favouriting
    const propertyExists = await prisma.property.findUnique({
        where: { id: pId },
    });

    if (!propertyExists) {
        throw new ApiError(404, 'Property not found');
    }

    // 2. Check for existing favourite
    const existing = await prisma.favourite.findUnique({
        where: {
            userId_propertyId: {
                userId: userId,
                propertyId: pId,
            },
        },
    });

    if (existing) {
        throw new ApiError(400, 'This property is already in your favourites');
    }

    // 3. Create the link
    const favourite = await prisma.favourite.create({
        data: {
            userId: userId,
            propertyId: pId,
        },
    });

    res.status(201).json(new ApiResponse(201, favourite, 'Added to favourites'));
});


export const removeFromFavourites = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const { propertyId } = req.params;

    // Prisma requires a compound unique index (@@unique) in the schema to use this syntax
    await prisma.favourite.delete({
        where: {
            userId_propertyId: {
                userId: userId,
                propertyId: Number(propertyId),
            },
        },
    });

    res.status(200).json(new ApiResponse(200, null, 'Removed from favourites'));
});

export const getFavourites = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const favourites = await prisma.favourite.findMany({
        where: { userId },
        include: {
            property: true, // Returns full property details
        },
    });

    res.status(200).json(new ApiResponse(200, favourites, 'Favourites retrieved successfully'));
});

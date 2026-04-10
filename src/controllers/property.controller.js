import prisma from '../config/prisma.js';
import asyncHandler from '../utils/Asynchandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';

// ✅ GET SEEDED PROPERTIES
export const getSeedProperties = asyncHandler(async (req, res) => {
    const properties = await prisma.property.findMany({
        where: { isSeeded: true },
        orderBy: { id: 'desc' },
    });

    return res.status(200).json(new ApiResponse(200, properties, 'Seed properties fetched'));
});

export const getPropertyById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
        where: { id: Number(id) },
    });

    if (!property) {
        throw new ApiError(404, 'Property not found');
    }

    return res.status(200).json(new ApiResponse(200, property, 'Property details fetched'));
});

import prisma from "../config/prisma.js";
import asyncHandler from "../utils/Asynchandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createProperty = asyncHandler(async (req, res) => {
    const { title, description, price, location } = req.body;
const ownerid = req.user.id; // Assuming the authenticated user's ID is available in req.user

    const property = await prisma.property.create({
        data: {
            title,
            description,
            price: Number(price),
            location,
            userId: ownerid, // Associate the property with the authenticated user

        },
    });

    res.status(201).json(new ApiResponse(201, property, 'Property created successfully'));
});
export const getProperties = asyncHandler(async (req, res) => {
    const properties = await prisma.property.findMany();
    res.status(200).json(new ApiResponse(200, properties, 'Properties retrieved successfully'));
});

export const getPropertyById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const property = await prisma.property.findUnique({
        where: { id: Number(id) },
    });

    if (!property) {
        throw new ApiError(404, 'Property not found');
    }

    res.status(200).json(new ApiResponse(200, property, 'Property retrieved successfully'));
});

export const updateProperty = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, description, price, location } = req.body;

    const property = await prisma.property.findUnique({
        where: { id: Number(id) },
    });

    if (!property) {
        throw new ApiError(404, 'Property not found');
    }

    const updatedProperty = await prisma.property.update({
        where: { id: Number(id) },
        data: {
            title,
            description,
            price: Number(price),
            location,
        },
    });

    res.status(200).json(new ApiResponse(200, updatedProperty, 'Property updated successfully'));
});

export const deleteProperty = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const property = await prisma.property.findUnique({
        where: { id: Number(id) },
    });

    if (!property) {
        throw new ApiError(404, 'Property not found');
    }

    await prisma.property.delete({
        where: { id: Number(id) },
    });

    res.status(200).json(new ApiResponse(200, null, 'Property deleted successfully'));
});
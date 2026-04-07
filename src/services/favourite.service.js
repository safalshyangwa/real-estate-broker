// import prisma from "../config/prisma.js";

// export const getFavourites = async userId => {
//     return prisma.favourite.findMany({
//         where: { userId },
//         include: { property: true },
//     });
// };

// export const addFavourite = async (userId, propertyId) => {
//     return prisma.favourite.create({
//         data: { userId, propertyId: Number(propertyId) },
//     });
// };

// export const removeFavourite = async (userId, propertyId) => {
//     return prisma.favourite.delete({
//         where: {
//             userId_propertyId: {
//                 userId,
//                 propertyId: Number(propertyId),
//             },
//         },
//     });
// };



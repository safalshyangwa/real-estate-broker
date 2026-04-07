import express from 'express';
import { Authmiddleware } from '../middleware/auth.middleware.js';
import { addToFavourites,removeFromFavourites,getFavourites } from '../controllers/favourite.controller.js';  

const router = express.Router();
router.get('/', Authmiddleware, getFavourites);
router.post('/:propertyId', Authmiddleware, addToFavourites);
router.delete('/:propertyId', Authmiddleware, removeFromFavourites);

export default router;
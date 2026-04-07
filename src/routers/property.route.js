import express from 'express';
import { Authmiddleware } from '../middleware/auth.middleware.js';
import { getProperties, getPropertyById, createProperty, updateProperty, deleteProperty } from '../controllers/property.controller.js';

const router = express.Router();

router.get('/', getProperties);
router.get('/:id', getPropertyById);
router.post('/create', Authmiddleware, createProperty);
router.put('/:id', Authmiddleware, updateProperty);
router.delete('/:id', Authmiddleware, deleteProperty);

export default router;
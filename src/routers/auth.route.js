import express, { Router } from 'express';
const router=Router();

import { register,loginUser,me, Logout } from '../controllers/auth.controller.js';
import { Authmiddleware } from '../middleware/auth.middleware.js';


router.post('/register', register)
router.post('/login', loginUser)
router.get('/me', Authmiddleware, me)
router.post('/logout', Logout);

export default router;
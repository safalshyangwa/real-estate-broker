import express, { Router } from 'express';
const router=Router();

import { register,loginUser,me, Logout } from '../controllers/auth.controller.js';


router.post('/register', register)
router.post('/login', loginUser)
router.get('/me', me)
router.post('/logout', Logout);

export default router;
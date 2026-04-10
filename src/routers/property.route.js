import express from 'express';

import {

    getSeedProperties,
  
} from '../controllers/property.controller.js';

const router = express.Router();


router.get('/seed', getSeedProperties);


export default router;

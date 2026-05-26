import express from 'express';
import { validateJWT } from '../middlewares/validateJWT.middleware';
import { getUserCart } from '../controllers/cart.controller';

const router = express.Router();

router.get('/', validateJWT, getUserCart);

export default router;

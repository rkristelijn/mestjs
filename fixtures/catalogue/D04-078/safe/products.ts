// catalogue D04-078, safe form: auth applied to every verb of the router.
import { Router } from 'express';
import { isAuthorized, listProducts, removeProduct } from './lib';

const router = Router();
router.use(isAuthorized());
router.get('/api/Products', listProducts);
router.delete('/api/Products/:id', removeProduct);
router.put('/api/Products/:id', removeProduct);
export default router;

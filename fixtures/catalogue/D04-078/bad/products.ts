// catalogue D04-078, bad form. INTENTIONAL (CWE-285): auth on one verb only.
import { Router } from 'express';
import { isAuthorized, listProducts, removeProduct } from './lib';

const router = Router();
router.get('/api/Products', isAuthorized(), listProducts);
router.delete('/api/Products/:id', removeProduct);
router.put('/api/Products/:id', removeProduct);
export default router;

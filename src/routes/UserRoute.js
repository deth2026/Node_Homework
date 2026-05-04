import express from 'express';
import userController from '../controllers/UserContoller.js';
import productController from '../controllers/ProductController.js';

const router = express.Router();

router.get('/users', (req, res) => userController.listUsers(req, res));
router.get('/users/:id', (req, res) => userController.getUser(req, res));
router.post('/users', (req, res) => userController.addUser(req, res));
router.put('/users/:id', (req, res) => userController.editUser(req, res));
router.delete('/users/:id', (req, res) => userController.removeUser(req, res));
//  product
router.get('/products', (req, res) => productController.listProduct(req, res));
router.get('/products/:id', (req, res) => productController.getProduct(req, res));
router.post('/products', (req, res) => productController.addProduct(req, res));
router.put('/products/:id', (req, res) => productController.editProduct(req, res));
router.delete('/products/:id', (req, res) => productController.removeProduct(req, res));

export default router;
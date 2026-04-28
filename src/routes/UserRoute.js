import express from 'express';
import userController from '../controllers/UserContoller.js';

const router = express.Router();

// Routes
router.get('/users', (req, res) => userController.listUsers(req, res));
router.post('/users', (req, res) => userController.addUser(req, res));
router.put('/users/:id', (req, res) => userController.editUser(req, res));
router.delete('/users/:id', (req, res) => userController.removeUser(req, res));

export default router;
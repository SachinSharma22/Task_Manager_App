import express from 'express'
import {signup, login} from '../controller/userController.js'

const router = express.Router();

router.post('/login',login)
router.post('/signup',signup);

export default router;
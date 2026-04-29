import express from 'express';
import { isAuthenticated } from '../../middleware/auth.middleware.js';
import { validateRequest } from '../../middleware/validation.middleware.js';
import * as reviewsController from './reviews.controller.js';
import { validateCreateReview } from './reviews.validation.js';

const router = express.Router();

router.get('/list-review', reviewsController.list);
router.post('/add-review', isAuthenticated, validateRequest(validateCreateReview), reviewsController.create);

export default router;


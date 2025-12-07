import { Router } from 'express';
import { UrlController } from '../services/url.service.js';
import type { UrlData } from '../models/url.model.js';

const router = Router();

const urlController = new UrlController();

router.post('/shorten', urlController.createShortUrl);

router.get('/status/:id', urlController.getStats);

router.get('/:id', urlController.redirectUrl);

export default router;

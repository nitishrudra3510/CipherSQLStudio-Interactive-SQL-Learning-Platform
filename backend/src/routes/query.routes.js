import express from 'express';
import { workspaceUser } from '../middleware/workspaceUser.js';
import { executeQueryController } from '../controllers/query.controller.js';

const router = express.Router();

router.post('/execute', workspaceUser, executeQueryController);

export default router;

import express from 'express';
import { workspaceUser } from '../middleware/workspaceUser.js';
import {
  getAllAssignmentsController,
  getAssignmentController,
  initializeAssignmentController
} from '../controllers/assignment.controller.js';

const router = express.Router();

router.get('/', getAllAssignmentsController);

router.get('/:id', getAssignmentController);

router.post('/initialize', workspaceUser, initializeAssignmentController);

export default router;

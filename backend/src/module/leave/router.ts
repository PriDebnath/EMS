import { Router } from "express";
import { createLeaveController,getAllLeaveController,deleteLeaveController } from './controller'

const router = Router()

router.post('/', createLeaveController)
router.get('/', getAllLeaveController)
router.delete('/:id', deleteLeaveController)

export { router }
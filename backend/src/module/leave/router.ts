import { Router } from "express";
import { createLeaveController,getAllLeaveController } from './controller'

const router = Router()

router.post('/', createLeaveController)
router.get('/', getAllLeaveController)

export { router }
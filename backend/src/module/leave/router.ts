import { Router } from "express";
import {
     createLeaveController,
    getAllLeaveController,
    deleteLeaveController,
updateLeaveController
 } from './controller'

const router = Router()

router.post('/', createLeaveController)
router.get('/', getAllLeaveController)
router.patch('/:id', updateLeaveController)
router.delete('/:id', deleteLeaveController)

export { router }
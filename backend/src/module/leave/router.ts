import { Router } from "express";
import {
     createLeaveController,
    getAllLeaveController,
    deleteLeaveController,
updateLeaveController,
changeLeaveStatusController
 } from './controller'

const router = Router()

router.post('/', createLeaveController)
router.get('/', getAllLeaveController)
router.patch('/change-status/:id', changeLeaveStatusController)
router.patch('/:id', updateLeaveController)
router.delete('/:id', deleteLeaveController)

export { router }
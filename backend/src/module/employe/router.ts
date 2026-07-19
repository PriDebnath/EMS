import { Router } from "express";
import {
  getEmployeesController,
  getEmployeeController,
  createEmployeeController,
  updateEmployeeController,
  deleteEmployeeController,
  getDashboardStatsController,
  getOrganizationTreeController,
} from "./controller";
import { validateJwt } from "../../middleware/validate-jwt";

const router = Router();
/**
 * @swagger
 * /api/employees/stats:
 *   get:
 *     summary: Get all employees stat
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/stats", validateJwt, getDashboardStatsController);

/**
 * @swagger
 * /api/employees/tree:
 *   get:
 *     summary: Get all employees stat
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  "/tree",
  validateJwt,
  getOrganizationTreeController
);


/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", validateJwt, getEmployeesController);

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get employee by id
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/:id", validateJwt, getEmployeeController);

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create employee
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", validateJwt, createEmployeeController);

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Update employee
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", validateJwt, updateEmployeeController);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Soft delete employee
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", validateJwt, deleteEmployeeController);



export { router };
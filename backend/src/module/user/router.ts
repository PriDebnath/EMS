import { Router } from "express";
import {
  getUsersController,
  getUserController,
  createUserController,
  updateUserController,
  deleteUserController,
  getDashboardStatsController,
  getOrganizationTreeController,
} from "./controller";
// import { validateJwt } from "../../middleware/validate-jwt";

const router = Router();
/**
 * @swagger
 * /api/users/stats:
 *   get:
 *     summary: Get all users stat
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/stats",  getDashboardStatsController);

/**
 * @swagger
 * /api/users/tree:
 *   get:
 *     summary: Get all users stat
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  "/tree",
  getOrganizationTreeController
);


/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/",  getUsersController);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by id
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/:id", getUserController);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create user
 *     responses:
 *       201:
 *         description: Created
 */
router.post("/", createUserController);

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user
 *     responses:
 *       200:
 *         description: Updated
 */
router.put("/:id", updateUserController);

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Soft delete user
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete("/:id", deleteUserController);



export { router };
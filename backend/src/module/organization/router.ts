import { Router } from "express";
import {
  getAllOrganizationController,
  getOrganizationTreeController,
  updateOrganizationController,
  getOrganizationStatsController,
  getOrganizationController,
} from "./controller";

const router = Router();

/**
 * @swagger
 * /api/organization/tree:
 *   get:
 *     summary: Get all organization tree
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
 * /api/organization/stats:
 *   get:
 *     summary: Get all organization stats
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  "/stats",
  getOrganizationStatsController
);




router.get('/:id', getOrganizationController)
router.patch('/:id', updateOrganizationController)

/**
 * @swagger
 * /api/organization/tree:
 *   get:
 *     summary: Get all organization tree
 *     responses:
 *       200:
 *         description: Success
 */
router.get(
  "/",
  getAllOrganizationController
);


export { router };
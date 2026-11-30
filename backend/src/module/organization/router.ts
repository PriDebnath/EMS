import { Router } from "express";
import {
getAllOrganizationController,
  getOrganizationTreeController,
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
import { Router } from "express";
import {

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


export { router };
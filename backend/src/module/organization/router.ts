import { Router } from "express";
import {

  getOrganizationTreeController,
} from "./controller";
import { validateJwt } from "../../middleware/validate-jwt";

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
  validateJwt,
  getOrganizationTreeController
);


export { router };
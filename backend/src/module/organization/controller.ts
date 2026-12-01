import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getAllOrganization,
  getOrganizationTree,
  updateOrganization,
  getOrganizationStats,
  getOrganization,
} from "./service";
import { getAllOrganizationQuerySchema, organizationUpdateSchema } from "./schema";

export const getOrganizationTreeController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      let userId = req?.user?.id
      if (!userId) {
        return res.status(401).json({ error: "User is required" })
      }
      const tree = await getOrganizationTree(userId);
      res.status(200).json(tree);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };



export const updateOrganizationController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      let userId = req?.user?.id
      if (!userId) {
        return res.status(401).json({ error: "User is required" })
      }

      let organizationId = req?.params?.id as string
      if (!organizationId) {
        return res.status(400).json({ error: "Organization is required" })
      }
      
      const validatedData = await organizationUpdateSchema.parseAsync({
        ...req.body,
        id: parseInt(organizationId),
      });
      const result = await updateOrganization(validatedData);
      res.status(200).json(result);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };


export const getAllOrganizationController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      let userId = req?.user?.id
      if (!userId) {
        return res.status(401).json({ error: "User is required" })
      }
      let valid = await getAllOrganizationQuerySchema.parseAsync(req.query)
      const r = await getAllOrganization(valid);
      res.status(200).json(r);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };

export const getOrganizationController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      let userId = req?.user?.id
      if (!userId) {
        return res.status(401).json({ error: "User is required" })
      }
      const r = await getOrganization(parseInt(req.params.id  as string)as number);
      res.status(200).json(r);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };


  
  export const getOrganizationStatsController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      let userId = req?.user?.id
      if (!userId) {
        return res.status(401).json({ error: "User is required" })
      }
      const r = await getOrganizationStats();
      res.status(200).json(r);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };

import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getAllOrganization,
  getOrganizationTree,
} from "./service";
import { getAllOrganizationQuerySchema } from "./schema";

export const getOrganizationTreeController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
          let userId = req?.user?.id
    if(!userId){
     return res.status(401).json({error: "User is required"})
    }
      const tree =  await getOrganizationTree(userId);
      res.status(200).json(tree);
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
    if(!userId){
     return res.status(401).json({error: "User is required"})
    }
    let valid = await getAllOrganizationQuerySchema.parseAsync(req.query)
      const r =  await getAllOrganization(valid);
      res.status(200).json(r);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };

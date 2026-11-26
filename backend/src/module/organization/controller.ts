import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getOrganizationTree,
} from "./service";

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
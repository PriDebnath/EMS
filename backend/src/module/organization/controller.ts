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
      const tree =  await getOrganizationTree();

      res.status(200).json(tree);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };
import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getDashboardStats,
  getOrganizationTree,
} from "./service";
import { createUserSchema, getUserSchema, updateUserSchema } from "./schema";

export const getUsersController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const query =
        await getUserSchema.parseAsync(
          req.query
        );

      const users =
        await getUser(query);

      res.json(users);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };

export const getUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await getUserById(Number(req.params.id));
    res.status(200).json(user);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};

export const createUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const body =await createUserSchema.parseAsync(req.body);
    const user = await createUser(body);
    res.status(201).json(user);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};

export const updateUserController = async (
  req: Request,
  res: Response
) => {
  try {
    const body = await updateUserSchema.parseAsync(req.body);
    const user = await updateUser(
      Number(req.params.id),
      body
    );

    res.status(200).json(user);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};
export const deleteUserController = async (
  req: Request,
  res: Response
) => {
  try {
    await deleteUser(Number(req.params.id));

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    errorHandler({ response: res, error });
  }
};


export const getDashboardStatsController = async (
  req: Request,
  res: Response
) => {
  try {
    let userId = req?.user?.id
    if(!userId){
     return res.status(401).json({error: "User is required"})
    }
    const stats = await getDashboardStats(userId);
    res.status(200).json(stats);
  } catch (error) {
    errorHandler({
      response: res,
      error,
    });
  }
};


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
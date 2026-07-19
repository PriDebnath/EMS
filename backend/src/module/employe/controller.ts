import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getDashboardStats,
  getOrganizationTree,
} from "./service";
import { createEmployeeSchema, getEmployeesSchema, updateEmployeeSchema } from "./schema";

export const getEmployeesController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const query =
        await getEmployeesSchema.parseAsync(
          req.query
        );

      const employees =
        await getEmployees(query);

      res.json(employees);
    } catch (error) {
      errorHandler({
        response: res,
        error,
      });
    }
  };

export const getEmployeeController = async (
  req: Request,
  res: Response
) => {
  try {
    const employee = await getEmployeeById(Number(req.params.id));
    res.status(200).json(employee);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};

export const createEmployeeController = async (
  req: Request,
  res: Response
) => {
  try {
    const body =await createEmployeeSchema.parseAsync(req.body);
    const employee = await createEmployee(body);
    res.status(201).json(employee);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};

export const updateEmployeeController = async (
  req: Request,
  res: Response
) => {
  try {
    const body = await updateEmployeeSchema.parseAsync(req.body);
    const employee = await updateEmployee(
      Number(req.params.id),
      body
    );

    res.status(200).json(employee);
  } catch (error) {
    errorHandler({ response: res, error });
  }
};
export const deleteEmployeeController = async (
  req: Request,
  res: Response
) => {
  try {
    await deleteEmployee(Number(req.params.id));

    res.status(200).json({
      message: "Employee deleted successfully",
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
    const stats = await getDashboardStats();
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
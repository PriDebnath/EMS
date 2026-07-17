import { Request, Response } from "express";
import { errorHandler } from "../../utils/error-handler";
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "./service";

export const getEmployeesController = async (
  req: Request,
  res: Response
) => {
  try {
    const employees = await getEmployees();
    res.status(200).json(employees);
  } catch (error) {
    errorHandler({ response: res, error });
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
    const employee = await createEmployee(req.body);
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
    const employee = await updateEmployee(
      Number(req.params.id),
      req.body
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
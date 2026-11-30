import { Request, Response } from "express";
import sendResponse from "../../../shared/sendResponse";
import { serviceService } from "./category.service";
import { ICategory } from "./category.interface";
import { StatusCodes } from "http-status-codes";
import catchAsync from "../../../shared/catchAsync";

// Create category
const createCategory = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  if (!payload.image) {
    payload.image = "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000";
  }
  const result = await serviceService.createCategory(payload);
  sendResponse<ICategory>(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: "Category created successfully",
    data: result,
  });
});

// Get all categories
const getAllCategories = catchAsync(async (req: Request, res: Response) => {
  const result = await serviceService.getAllCategories(req.query);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Categories retrieved successfully",
    data: result,
  });
});

// Update category
const updateCategory = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const payload = req.body;
  const result = await serviceService.updateCategory(id, payload);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Category updated successfully",
    data: result,
  });
});

// Delete category
const deleteCategory = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await serviceService.deleteCategory(id);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: "Category deleted successfully",
    data: result,
  });
});

export const categoryController = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};

import QueryBuilder from "../../builder/QueryBuilder";
import { ICategory } from "./category.interface";
import { CategoryModel } from "./category.model";

// Create service
const createCategory = async (payload: ICategory) => {
  const result = await CategoryModel.create(payload);
  return result;
};

// Get all categories
const getAllCategories = async (query: Record<string, unknown>) => {
  const queryObj = { ...query };
  const filterCondition: any = {};
  if (queryObj.showAll === 'true' || queryObj.all === 'true') {
    // Show all categories without active filter
  } else if (queryObj.isActive !== undefined) {
    filterCondition.isActive = queryObj.isActive === 'true';
  } else {
    filterCondition.isActive = { $ne: false };
  }

  delete queryObj.showAll;
  delete queryObj.all;
  delete queryObj.isActive;

  const categoryQueryBuilder = new QueryBuilder(CategoryModel.find(filterCondition), queryObj)
    .search(['name'])
    .filter()
    .sort()
    .fields();

  const categories = await categoryQueryBuilder.modelQuery.lean();
  const totalCategories = await CategoryModel.countDocuments(filterCondition);

  return {
    categories,
    totalCategories,
  };
};

// Update service
const updateCategory = async (id: string, payload: Partial<ICategory>) => {
  const result = await CategoryModel.findByIdAndUpdate(id, payload, {
    new: true,
  });
  return result;
};

// Delete service
const deleteCategory = async (id: string) => {
  const result = await CategoryModel.findByIdAndDelete(id);
  return result;
};

export const serviceService = {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
};

import express from "express";
import { fileAndBodyProcessorUsingDiskStorage } from "../../middleware/processReqBody";
import { categoryController } from "./category.controller";

const router = express.Router();

router.post(
  "/",
  fileAndBodyProcessorUsingDiskStorage(),
  categoryController.createCategory
);
router.post(
  "/create",
  fileAndBodyProcessorUsingDiskStorage(),
  categoryController.createCategory
);
router.get("/", categoryController.getAllCategories);
router.patch(
  "/:id",
  fileAndBodyProcessorUsingDiskStorage(),
  categoryController.updateCategory
);
router.delete("/:id", categoryController.deleteCategory);

export const CategoryRoutes = router;

import express from "express";

import  {itemController }from "../controllers/itemController.js";

import {
  validateItem,
  validateUpdate
} from "../middleware/validateItem.js";

import { demoGuard } from "../middleware/demoGuard.js";

const router = express.Router();

// GET all items
router.get("/", itemController.getAllItems);

// GET one item
router.get("/:id", itemController.getItemById);

// POST create item
router.post(
  "/",
  validateItem,
  itemController.createItem
);

// PATCH update item
router.patch(
  "/:id",
  validateUpdate,
  itemController.updateItem
);

// PATCH claim item
router.patch("/:id/claim", itemController.claimItem);

// DELETE item
router.delete(
  "/:id",
  demoGuard,
  itemController.deleteItem
);

export default router;
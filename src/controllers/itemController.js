import * as itemService from "../services/itemService.js";

// GET all items
export function getAllItems(req, res, next) {
  try {
    const { type, status } = req.query;

    if (type && !["lost", "found"].includes(type)) {
      return res.status(400).json({
        error: "Type must be lost or found"
      });
    }

    if (status && !["open", "claimed"].includes(status)) {
      return res.status(400).json({
        error: "Status must be open or claimed"
      });
    }

    const items = itemService.getAllItems({ type, status });

    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
}

// GET one item
export function getItemById(req, res, next) {
  try {
    const item = itemService.getItemById(req.params.id);

    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
}

// POST create item
export function createItem(req, res, next) {
  try {
    const newItem = itemService.createItem(req.body);

    res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
}

// PATCH update item
export function updateItem(req, res, next) {
  try {
    const updatedItem = itemService.updateItem(
      req.params.id,
      req.body
    );

    res.status(200).json(updatedItem);
  } catch (error) {
    next(error);
  }
}

// PATCH claim item
export function claimItem(req, res, next) {
  try {
    const claimedItem = itemService.claimItem(req.params.id);

    res.status(200).json(claimedItem);
  } catch (error) {
    next(error);
  }
}

// DELETE item
export function deleteItem(req, res, next) {
  try {
    itemService.deleteItem(req.params.id);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
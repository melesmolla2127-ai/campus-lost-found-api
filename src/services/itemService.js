// Initial sample reports
let items = [
  {
    id: 1,
    name: "Black Backpack",
    description: "Black bag with a blue notebook inside",
    location: "Main Library",
    type: "lost",
    status: "open",
    dateReported: "2026-12-17"
  },
  {
    id: 2,
    name: "White USB Charger",
    description: "65W laptop charger",
    location: "Engineering Building",
    type: "found",
    status: "open",
    dateReported: "2026-12-17"
  },
  {
    id: 3,
    name: "Student ID Card",
    description: "University student identification card",
    location: "Cafeteria",
    type: "lost",
    status: "open",
    dateReported: "2026-12-16"
  },
  {
    id: 4,
    name: "Blue Notebook",
    description: "Blue mathematics notebook",
    location: "Classroom 204",
    type: "found",
    status: "open",
    dateReported: "2026-12-16"
  },
  {
    id: 5,
    name: "Silver Key",
    description: "Small silver door key",
    location: "Parking Area",
    type: "lost",
    status: "open",
    dateReported: "2026-12-15"
  },
  {
    id: 6,
    name: "Black Wallet",
    description: "Black leather wallet",
    location: "Student Lounge",
    type: "found",
    status: "claimed",
    dateReported: "2026-12-15"
  }
];

// Custom error helper
function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

// Validate item ID
function validateId(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw createError("Invalid item ID", 400);
  }

  return numericId;
}

// Find item by ID
function findItem(id) {
  const numericId = validateId(id);

  const item = items.find(item => item.id === numericId);

  if (!item) {
    throw createError("Item not found", 404);
  }

  return item;
}

// Get all items
export function getAllItems(filters = {}) {
  let result = [...items];

  if (filters.type) {
    result = result.filter(item => item.type === filters.type);
  }

  if (filters.status) {
    result = result.filter(item => item.status === filters.status);
  }

  return result;
}

// Get one item
export function getItemById(id) {
  return findItem(id);
}

// Create item
export function createItem(data) {
  const newId = items.length > 0
    ? Math.max(...items.map(item => item.id)) + 1
    : 1;

  const newItem = {
    id: newId,
    name: data.name.trim(),
    description: data.description.trim(),
    location: data.location.trim(),
    type: data.type,
    status: "open",
    dateReported: new Date().toISOString().slice(0, 10)
  };

  items.push(newItem);

  return newItem;
}

// Update item
export function updateItem(id, data) {
  const item = findItem(id);

  if (item.status === "claimed" &&
      ["name", "type", "location"].some(field => field in data)) {
    throw createError(
      "Cannot change name, type or location of a claimed item",
      409
    );
  }

  Object.assign(item, data);

  return item;
}

// Claim item
export function claimItem(id) {
  const item = findItem(id);

  if (item.status === "claimed") {
    throw createError("Item already claimed", 409);
  }

  item.status = "claimed";

  return item;
}

// Delete item
export function deleteItem(id) {
  const item = findItem(id);

  items = items.filter(existingItem => existingItem.id !== item.id);
}
const allowedFields = [
  "name",
  "description",
  "location",
  "type"
];

export function validateItem(req, res, next) {
  const { name, description, location, type } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim()
  ) {
    return res.status(400).json({
      error: "A valid name is required"
    });
  }

  if (
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      error: "A valid description is required"
    });
  }

  if (
    typeof location !== "string" ||
    !location.trim()
  ) {
    return res.status(400).json({
      error: "A valid location is required"
    });
  }

  if (!["lost", "found"].includes(type)) {
    return res.status(400).json({
      error: "Type must be lost or found"
    });
  }

  next();
}

// Validate PATCH requests
export function validateUpdate(req, res, next) {
  const data = req.body;

  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data)
  ) {
    return res.status(400).json({
      error: "Request body must be an object"
    });
  }

  const fields = Object.keys(data);

  if (fields.length === 0) {
    return res.status(400).json({
      error: "At least one field is required"
    });
  }

  const invalidField = fields.find(
    field => !allowedFields.includes(field)
  );

  if (invalidField) {
    return res.status(400).json({
      error: `Field '${invalidField}' cannot be updated`
    });
  }

  for (const field of fields) {
    if (
      typeof data[field] !== "string" ||
      !data[field].trim()
    ) {
      return res.status(400).json({
        error: `A valid ${field} is required`
      });
    }
  }

  if (data.type && !["lost", "found"].includes(data.type)) {
    return res.status(400).json({
      error: "Type must be lost or found"
    });
  }

  req.body = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value.trim()
    ])
  );

  next();
}
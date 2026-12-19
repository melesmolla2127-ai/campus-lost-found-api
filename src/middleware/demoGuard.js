export function demoGuard(req, res, next) {
  const role = process.env.DEMO_ROLE;

  if (role !== "admin") {
    return res.status(403).json({
      error: "Admin access required"
    });
  }

  next();
}
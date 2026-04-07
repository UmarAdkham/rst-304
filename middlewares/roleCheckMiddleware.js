export const roleCheck = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const user = req.user;
		if (!allowedRoles.includes(user.role)) {
        return res
          .status(403)
          .json({ message: "You are not allowed to access this path" });
      }
      next();
    } catch (error) {
      console.log(error);
      res.json({ message: error.message });
    }
  };
};

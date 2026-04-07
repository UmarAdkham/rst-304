import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const headers = req.headers.authorization;
    console.log(headers);
    if (!headers) {
      res.json({ message: "No token provided" });
      return;
    }
    const token = headers.split(" ")[1];

    const userPayload = jwt.verify(token, process.env.SECRET_WORD);
    if (!userPayload) {
      res.json({ message: "Invalid token" });
      return;
    }
    req.user = userPayload
    next();
  } catch (error) {
		console.log(error)
		res.json({message: error.message})
	}
};

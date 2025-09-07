import jwt from "jsonwebtoken";

export const validateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    const token = authHeader.startsWith("Bearer") && authHeader.split(" ")[1];
    if (!token) {
      res.status(400).json("token not present");
      return;
    }
    jwt.verify(token, process.env.JWT_SECRET , (err, decoded) => {
      if (err) {
        res.status(400);
        return;
      }
      const { email, userId } = decoded ;
      req.user = {
        businessId :userId,
        email
      }
      next();
    }
    )
  } catch (error) {
    res.status(400).json({ message: "Something went wrong" });
  }
}
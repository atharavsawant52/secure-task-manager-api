const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Access denied. No token provided.");
      error.statusCode = 401;
      return next(error);
    }

    const token = authHeader.substring(7);
    
    if (!token) {
      const error = new Error("Access denied. No token provided.");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      const jwtError = new Error("Invalid token");
      jwtError.statusCode = 401;
      return next(jwtError);
    }
    
    if (error.name === "TokenExpiredError") {
      const expiredError = new Error("Token expired");
      expiredError.statusCode = 401;
      return next(expiredError);
    }
    
    next(error);
  }
};

module.exports = authenticate;

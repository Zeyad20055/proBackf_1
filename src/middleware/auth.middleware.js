// const jwt = require("jsonwebtoken");

// const auth = async (req, res, next) => {
//   try {
//     const authHeader = req.header("Authorization");

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).send({ message: "No token provided" });
//     }

//     const token = authHeader.replace("Bearer ", "");

//     const decoded = jwt.verify(token, process.env.SECRET_KEY);

//     const user = await User.findOne({
//       _id: decoded._id,
//       "tokens.token": token,
//     });

//     if (!user) {
//       return res.status(401).send({ message: "User not found" });
//     }

//     req.user = user;
//     req.token = token;

//     next();
//   } catch (error) {
//     res.status(401).send({ message: "Invalid token!!" });
//   }
// };
// module.exports = auth;
//==================================================
const jwt = require("jsonwebtoken");
const User = require("../models/uers.models");
const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).send({ message: "No token provided" });
    }
    const token = authHeader.replace("Bearer ", "");
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    const user = await User.findOne({ _id: decode._id, "tokens.token": token });
    if (!user) {
      return res.status(401).send({ message: "user not found" });
    }
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    res.status(401).send({ message: "Invalid token!!❌❌❌" });
  }
};

module.exports = auth;

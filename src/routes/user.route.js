const express = require("express");
const User = require("../models/uers.models");
const { default: mongoose } = require("mongoose");
const router = express.Router();
const multer = require("multer");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth.middleware");
const { adminRole } = require("../middleware/adminRole.middlesare");
// ============================================================
// 1️⃣  POST /register — إنشاء حساب جديد
// ============================================================
/*
router.post("/register", async (req, res) => {
  try {
    const{name , email , password} = req.body
    const user = new User({name , email , password});
    const token =jwt.sign({id: user._id}, "mostafa7i", {expiresIn:"1h"})
    user.token = token
    await user.save();
    res.status(201).send({ message: "created Account!" ,user,token});
  } catch (error) {
    res.status(500).send(error);
  }
});
*/
//!==========================================================

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.genrateToken();
    await user.save();
    res.status(201).send({ message: "created Account!" });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// ============================================================
// 2️⃣  GET /getUser — جلب كل اليوزرز
// ============================================================
router.get( "/getUser",async (req, res) => {
 
 
  
    try {
      const user = await User.find({});
      res.status(200).send(user);
    } catch (error) {
      res.status(500).send(error);
    }
  },
);

// ============================================================
// 3️⃣  GET /getOne/:id — جلب يوزر واحد عن طريق الـ ID
// ============================================================
router.get(
  "/getOne/:id",
  auth,
  adminRole("admin", "student"),
  async (req, res) => {
    try {
      const id = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).send({ message: "Invalid input" });
      }

      const getOne = await User.findById(id);

      if (!getOne)
        return res.status(404).send({ message: "user is not found" });

      res.status(200).send(getOne);
    } catch (error) {
      res.status(500).send(error);
    }
  },
);

// ============================================================
// 4️⃣  PATCH /update/:id — تعديل بيانات يوزر عن طريق الـ ID
// ============================================================
router.patch("/update/:id", auth, adminRole("student"), async (req, res) => {
  try {
    const id = req.params.id;

    const updata = await User.findById(id);

    if (!updata) return res.status(404).send({ message: "user is not found" });

    Object.keys(req.body).forEach((ele) => (updata[ele] = req.body[ele]));

    await updata.save();

    res.status(200).send(updata);
  } catch (error) {
    res.status(500).send(error);
  }
});

// ============================================================
// 5️⃣  DELETE /deletOne/:id — حذف يوزر عن طريق الـ ID
// ============================================================
router.delete("/deletOne/:id",  async (req, res) => {
  try {
    const id = req.params.id;

    const delet = await User.findByIdAndDelete(id);

    if (!delet) return res.status(404).send({ message: "user is not found" });

    res.status(200).send({ message: "Account deleted!!!" });
  } catch (error) {
    res.status(500).send(error);
  }
});

// ============================================================
// 6️⃣  POST /uploadImage/:id — رفع صورة
// ============================================================
const config = multer({
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 1,
  },
});

// Upload Image
router.post("/avatar/:id", config.single("avatar"), async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid input" });
    }

    if (!req.file) {
      return res.status(400).send({ message: "Please upload an image" });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    user.avatar = req.file.buffer;
    user.avatarType = req.file.mimetype;

    await user.save();

    res.status(200).send({ message: "Image uploaded successfully!" });
  } catch (error) {
    res.status(500).send(error);
  }
});

// Get Image
router.get("/avatar/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid input" });
    }

    const user = await User.findById(id);

    if (!user || !user.avatar) {
      return res.status(404).send({ message: "User or avatar not found!" });
    }

    res.set("Content-Type", user.avatarType);
    res.send(user.avatar);
  } catch (error) {
    res.status(500).send(error);
  }
});

// ============================================================
// 6️⃣  sining out / logout
// ============================================================
router.post("/login", async (req, res) => {
  try {
    const user = await User.findByCradentials(
      req.body.email,
      req.body.password,
    );
    if (!user) return res.status(404).send({ message: "user is not found!" });
    await user.genrateToken();

    res.status(200).send({ message: "login Successfully!" });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.get("/profile", auth, async (req, res) => {
  try {
    res.send(req.user);
  } catch (error) {
    console.log(error.message);
  }
});
router.delete("/logout", auth, async (req, res) => {
  try {
    req.user.token = req.user.tokens.filter((f) => f.token !== req.token);
    await req.user.save();
    res.send("logout succfull!!");
  } catch (error) {
    console.log(error.message);
  }
});
router.delete("/logoutAll", auth, async (req, res) => {
  try {
    req.user.tokens = [];
    await req.user.save();
    res.send("logOUt from all Dvice");
    res.send("logout succfull!!");
  } catch (error) {
    console.log(error.message);
  }
});
module.exports = router;

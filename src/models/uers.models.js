const mongoose = require("mongoose");
const validator = require("validator");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ============================================================
// mongoose  - عشان نتعامل مع الـ database ونعمل الـ Schema
// validator - library جاهزة فيها functions للتحقق من البيانات
// bcryptjs  - عشان نشفر الـ password قبل ما يتحفظ في الـ database
//  npm i multer  - عشان نرفع صور في المستقبل
// ============================================================

// بنعمل Schema - يعني بنحدد شكل البيانات اللي هتتحفظ في الـ database
const userData = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid Email");
        }
      },
    },

    age: {
      type: Number,
      default: 18,
      validate(value) {
        if (value <= 0) {
          throw new Error("Age must be positive!");
        }
      },
    },
    tokens: [
      {
        token: {
          type: String,
        },
      },
    ],
    password: {
      type: String,
      required: true,
      trim: true,
      validate(value) {
        var strongRegex = new RegExp(
          "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\\$%\\^&\\*])(?=.{8,})",
        );
        if (!strongRegex.test(value)) {
          throw new Error(
            "Password must include lower, upper, number & special char",
          );
        }
      },
    },
    // isAdmin:{
    //   type: Boolean,
    //   default:false
    // },
    role: {
      type: String,
      enum: ["student", "admin", "supervisor", "company"],
      default: "student",
    },

    avatar: Buffer,
    avatarType: String,
  },
  {
    timestamps: true,
  },
);
// userData.virtual("tasks", {
//   ref: "Task",
//   localField: "_id",
//   foreignField: "owner",
// })
// ============================================================
// pre("save") - Middleware بتتشغل تلقائي قبل كل .save()
// يعني أي حد بيعمل register أو بيعدل الـ password
// الكود ده هيتنفذ تلقائي قبل ما البيانات تتحفظ
// ============================================================
userData.pre("save", async function () {
  const user = this; // this = الـ document اللي بيتحفظ دلوقتي

  // isModified بتتحقق هل الـ password اتغير أو اتبعت جديد؟
  // عشان منشفرش الـ password أكتر من مرة لو اليوزر عدّل حاجة تانية
  if (user.isModified("password"))
    // bcryptjs.hash بتشفر الـ password
    // الـ 10 = عدد مرات التشفير (salt rounds)
    // 8  ← سريع  لكن أضعف أمانًا
    // 10 ← متوازن ✅ (الأنسب للاستخدام العادي)
    // 12 ← أقوى  لكن أبطأ شوية
    // 13 ← الأقوى لكن بيأخذ وقت أطول
    user.password = await bcryptjs.hash(user.password, 10);
});

userData.statics.findByCradentials = async (em, pass) => {
  const user = await User.findOne({ email: em });
  if (!user) {
    throw new Error("Invalid Email and password");
  }
  const isMatched = await bcryptjs.compare(pass, user.password);
  if (!isMatched) {
    throw new Error("Invalid password and Email ");
  }
  return user;
};
//!============================================================
userData.methods.genrateToken = async function () {
  const user = this;
  const token = jwt.sign({ _id: user._id.toString() }, process.env.SECRET_KEY, {
    expiresIn: "1h",
  });

  user.tokens = user.tokens.concat({ token });
  await user.save();
  return token;
};

const User = mongoose.model("User", userData);

module.exports = User; // بنـ export الـ Model عشان نستخدمه في الـ routes

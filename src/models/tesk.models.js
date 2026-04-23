const mongoose = require("mongoose");

// بنعمل Schema - يعني بنحدد شكل البيانات اللي هتتحفظ في الـ database
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
  },

  {
    timestamps: true,
  },
);

// ✅ الاسم صح وبيشاور على الـ Schema الصح
const TaskModel = mongoose.model("Task", taskSchema);

module.exports = TaskModel; // بنـ export الـ Model عشان نستخدمه في الـ routes

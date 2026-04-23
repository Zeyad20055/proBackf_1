const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const TaskModel = require("../models/tesk.models");
// ============================================================
//   POST /addTask — إنشاء مهمة جديدة
// ============================================================
router.post("/addTask", auth, async (req, res) => {
  try {
    const { title, desc } = req.body;

    const task = new TaskModel({
      owner: req.user._id,
      title,
      desc,
    });
    await task.save();
    res.status(201).send({
      message: "تم إضافة المهمة بنجاح!",
      task,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message || "حدث خطأ أثناء إضافة المهمة!",
    });
  }
});
// ============================================================
//   GET /getTask
// ============================================================
router.get("/getTask", auth, async (req, res) => {
  try {
    const tasks = await TaskModel.find({ owner: req.user._id }).populate("owner");

    res.status(200).send({ data: tasks });
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "حدث خطأ أثناء جلب المهام!" });
  }
});




 /*router.get("/getTask", async ,  (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).send({ message: "User not authenticated" });
    }

    await req.user.populate("tasks");

    const task = req.user.tasks;

    res.status(200).send({ data: task });
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "حدث خطأ أثناء جلب المهام!" });
  }
});*/
// ============================================================
//   GET /myTasks
// ============================================================
router.get("/myTasks/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;
    const task = await TaskModel.findOne({ _id: id, owner: req.user._id }).populate("owner");
    if (!task) {
      return res.status(404).send({ message: "المهمة غير موجودة" });
    }
    res.status(200).send({ data: task });
  } catch (error) {
    console.log(error.message);
    res.status(500).send({
      message: error.message || "حدث خطأ أثناء جلب المهمة!",
    });
  }
});

// ============================================================
//   PATCH /updateTask/:id — تعديل مهمة
// ============================================================
router.patch("/updateTask/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;

    const task = await TaskModel.findOneAndUpdate(
      { _id: id, owner: req.user._id },
      updates,
      { new: true, runValidators: true },
    );

    if (!task) {
      return res.status(404).send({ message: "المهمة غير موجودة" });
    }

    res.status(200).send({ message: "تم تعديل المهمة بنجاح!", task });
  } catch (error) {
    res.status(500).send({
      message: error.message || "حدث خطأ أثناء تعديل المهمة!",
    });
  }
});

// ============================================================
//   DELETE /deleteTask/:id — حذف مهمة
// ============================================================
router.delete("/deleteTask/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;

    const task = await TaskModel.findOneAndDelete({
      _id: id,
      owner: req.user._id,
    });

    if (!task) {
      return res.status(404).send({ message: "المهمة غير موجودة" });
    }

    res.status(200).send({ message: "تم حذف المهمة بنجاح!", task });
  } catch (error) {
    res.status(500).send({
      message: error.message || "حدث خطأ أثناء حذف المهمة!",
    });
  }
});
module.exports = router;

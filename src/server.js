/*
 * =============================================
 * 📁 هيكل المجلدات (FOLDER STRUCTURE)
 * =============================================
 * db/         ──► الاتصال بقاعدة البيانات
 * models/     ──► شكل البيانات (Schema)
 * routes/     ──► مسارات الـ API
 * server.js   ──► نقطة البداية (Entry Point)
 *
 * =============================================
 * 📦 المكتبات المطلوبة (PACKAGES)
 * =============================================
 * ❌  npm i mongodb     ── بطيء وصعب
 * ✅  npm i mongoose    ── أسهل وأنظم
 * ✅  npm i express     ── لبناء الـ Server
 * ✅  npm i validator   ── للتحقق من صحة البيانات
 * ✅  npm i bcryptjs    ── تشفير البيانات
 * ✅  npm i jsonwebtoken ── لإنشاء الـ Tokens
 *npm i cors        ── للسماح بالطلبات من مصادر مختلفة
 * ▶️  تشغيل السيرفر:  node src/server.js
 */

// ============================================================
// 🚀 إعداد الـ Server
// ============================================================

require("dotenv").config();
const express = require("express");
const { connectDB } = require("./db/mongoose");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const router = require("./routes/user.route");
app.use(router);

const task = require("./routes/tesk.route");
app.use(task);

const port = process.env.PORT || process.env.SECRET_PORT;

app.listen(port, () => {
  console.log(`✅ Server is running on port >>> ${port}`);
});

connectDB();

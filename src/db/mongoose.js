const mongoose = require("mongoose");
// mongoose - عشان نتعامل مع الـ MongoDB database

var url = "mongodb://127.0.0.1:27017/test";
// url - عنوان الـ database
// 127.0.0.1 - يعني localhost جهازك المحلي
// 27017     - البورت الافتراضي بتاع MongoDB
// test      - اسم الـ database

// بنعمل function ونـ export هي مباشرة عشان نستخدمها في ملف app.js
exports.connectDB = async () => {
  try {
    await mongoose.connect(url); // بنحاول نعمل اتصال بالـ database
    console.log("connection DB successfully 🟢🟢🟢🟢"); // لو الاتصال نجح
  } catch (error) {
    console.log(`Error in connected DB | ${error}`); // لو الاتصال فشل بنطبع الـ error
    process.exit(1); // بنوقف السيرفر تماماً لأنه من غير database مفيش فايدة يشتغل
  }
};

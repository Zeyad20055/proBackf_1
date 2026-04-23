// exports.adminRole = (req, res, next) => {
//     try {
//         if (!req.user || !req.user.isAdmin) {
//             return res.status(403).send({
//                 message: "غير مصرح لك بالدخول لهذا القسم!"
//             });
//         }

//         next();
//     } catch (error) {
//         return res.status(500).send({
//             message: "حدث خطأ في السيرفر"
//         });
//     }
// };
//!=================================================
exports.adminRole = (...allwoedRole) => {
  return (req, res, next) => {
    try {
      if (!req.user || !allwoedRole.includes(req.user.role)) {
        return res.status(403).send({
          message: "غير مصرح لك بالدخول لهذا القسم!",
        });
      }

      next();
    } catch (error) {
      return res.status(500).send({
        message: "حدث خطأ في السيرفر",
      });
    }
  };
};

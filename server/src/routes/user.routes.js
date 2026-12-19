const { Router } = require("express");
const user = require("../controllers/user.controller");
const { authLimiter } = require("../middleware/rateLimit");
const upiController = require("../controllers/upi.controller");
const router = Router();

router.get("/me", user.me);
router.patch("/me", user.updateMe);
router.post("/me/change-password", authLimiter, user.changePassword);
router.post("/me/logout-all", user.logoutAll);
router.delete("/me", authLimiter, user.deleteMe);
router.get("/me/upi", upiController.get);
router.put("/me/upi", upiController.set);
router.delete("/me/upi", upiController.clear);

module.exports = router;
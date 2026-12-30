import { Router } from "express";
import { updateMe, deleteMe } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// "me" always means the user in the token, so nobody can edit someone else.
router.route("/me").all(protect).patch(updateMe).delete(deleteMe);

export default router;

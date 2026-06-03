import express from "express";
import {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "../controllers/adminControlers";

const router = express.Router();

// Routes are mounted from server as /api/admins
router.get("/admin", getAllAdmins);
router.get("/admin/:id", getAdminById);
router.post("/admin", createAdmin);
router.put("/admin/:id", updateAdmin);
router.delete("/admin/:id", deleteAdmin);

export default router;

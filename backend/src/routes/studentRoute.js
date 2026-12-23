import {Router} from "express";
import { getStudents, getStudentsById, createStudent, updateStudent, deleteStudent} from "../controllers/studentController.js";
import { authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getStudents);
router.get("/:id",getStudentsById);

router.post("/", authorize("admin"), createStudent);
router.put("/:id", authorize("admin"), updateStudent);

router.delete("/:id", authorize("admin"), deleteStudent);

export default router;
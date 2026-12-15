import { Router } from "express";
import {getUserStats} from "../controllers/get.userStats.controller"
const router = Router();

router.get("/", async (req, res) => {
  try {
    const userId = parseInt(req.query.userId as string);
    const rows = await getUserStats(userId);
    return res.status(200).json(rows);
  } catch (error) {
    console.error("Error al obtener league_table_row:", error);
    return res.status(500).json({ error: "Hubo un error en el servidor." });
  }
});

export default router;
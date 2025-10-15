import express from "express";
import { backupService } from "../services/backup.service.js";

const router = express.Router();

router.post("/backup", async (req, res) => {
  try {
    const msg = await backupService.backupImages();
    res.json({ message: msg });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al realizar el backup" });
  }
});

router.post("/restore", async (req, res) => {
  try {
    const msg = await backupService.restoreImages();
    res.json({ message: msg });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al restaurar las imágenes" });
  }
});

export default router;

import express from "express";
import multer from "multer";
import path from "path";
import {
  listarProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  hacerBackup,
  restaurarBackup,
} from "../controllers/productos.controller.js";

const router = express.Router();

// Configuración de Multer para archivos temporales
const storageMulter = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`)
});

const upload = multer({
  storage: storageMulter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".gif"].includes(ext)) {
      return cb(new Error("Solo se permiten imágenes"));
    }
    cb(null, true);
  },
});

// Rutas CRUD
router.get("/", listarProductos);
router.post("/", upload.single("imagen"), crearProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

// Backup/Restore
router.post("/backup", hacerBackup);
router.post("/restore", restaurarBackup);

export default router;

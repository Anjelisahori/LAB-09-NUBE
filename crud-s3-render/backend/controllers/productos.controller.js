import { pool } from "../db/connection.js";
import { storage } from "../services/s3.service.js";

// ------------------------------
// LISTAR PRODUCTOS
// ------------------------------
export const listarProductos = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM productos ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al listar productos" });
  }
};

// ------------------------------
// CREAR PRODUCTO
// ------------------------------
export const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;
    let imagen_url = null;

    if (req.file) {
      imagen_url = await storage.upload(req.file); // Sube a S3 y devuelve URL
    }

    await pool.query(
      `INSERT INTO productos(nombre, descripcion, precio, stock, imagen_url) VALUES($1,$2,$3,$4,$5)`,
      [nombre, descripcion, precio || 0, stock || 0, imagen_url]
    );

    res.json({ success: true, message: "Producto creado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear producto" });
  }
};

// ------------------------------
// ACTUALIZAR PRODUCTO
// ------------------------------
export const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;

    await pool.query(
      `UPDATE productos SET nombre=$1, descripcion=$2, precio=$3, stock=$4 WHERE id=$5`,
      [nombre, descripcion, precio, stock, id]
    );

    res.json({ success: true, message: "Producto actualizado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar producto" });
  }
};

// ------------------------------
// ELIMINAR PRODUCTO
// ------------------------------
export const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT imagen_url FROM productos WHERE id=$1", [id]);

    if (result.rows.length > 0 && result.rows[0].imagen_url) {
      const url = result.rows[0].imagen_url;
      const key = url.split("/").pop(); // obtiene el nombre del archivo
      await storage.delete(key); // elimina del bucket principal
    }

    await pool.query("DELETE FROM productos WHERE id=$1", [id]);
    res.json({ success: true, message: "Producto eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
};

// ------------------------------
// BACKUP DE S3
// ------------------------------
export const hacerBackup = async (req, res) => {
  try {
    const source = process.env.AWS_BUCKET_NAME;
    const dest = process.env.AWS_BUCKET_BACKUP;

    const list = await storage.listObjects({ bucket: source });

    for (const item of list) {
      await storage.copyObject(source, item.Key, dest);
      await storage.delete(item.Key); // Elimina del bucket original
    }

    res.json({
      success: true,
      message: `✅ Backup realizado y ${list.length} imágenes eliminadas del bucket original.`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al hacer backup" });
  }
};

// ------------------------------
// RESTAURAR BACKUP
// ------------------------------
export const restaurarBackup = async (req, res) => {
  try {
    const source = process.env.AWS_BUCKET_BACKUP;
    const dest = process.env.AWS_BUCKET_NAME;

    const list = await storage.listObjects({ bucket: source });

    for (const item of list) {
      await storage.copyObject(source, item.Key, dest);
    }

    res.json({
      success: true,
      message: `✅ Restauración completada con ${list.length} imágenes restauradas al bucket principal.`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al restaurar backup" });
  }
};

# 🛒 CRUD de Productos con AWS S3

## Descripción

Este proyecto es una **aplicación web full-stack** que permite:

* Crear, listar, actualizar y eliminar productos.
* Subir imágenes de productos a **AWS S3**.
* Hacer **backup** de las imágenes en un bucket de respaldo.
* Restaurar imágenes desde el bucket de backup.
* Mantener el funcionamiento del CRUD aunque se mueva de Storage.
* Bucket de imágenes configurado como **público**.

El proyecto está dividido en:

* **Frontend React + Vite**: interfaz para usuarios.
* **Backend Node.js + Express**: API REST que conecta con PostgreSQL y AWS S3.

---

## 🌐 Enlaces

* **Frontend:** (https://lab-09-front-1.onrender.com)
* **Backend:** (https://lab-09-backend.onrender.com)

---

## 💻 Tecnologías utilizadas

* **Frontend:**

  * React 19
  * Vite
  * TailwindCSS / Bootstrap
  * Axios

* **Backend:**

  * Node.js 22
  * Express
  * PostgreSQL
  * AWS SDK para S3
  * Multer (para subir imágenes)

* **Infraestructura:**

  * Render (para desplegar frontend y backend)
  * AWS S3 (bucket público y backup)

---

## 🔧 Instalación y ejecución local

### 1️⃣ Clonar repositorio

```bash
git clone https://github.com/Anjelisahori/LAB-09-NUBE.git
cd LAB-09-NUBE
```

---

### 2️⃣ Backend

```bash
cd backend
npm install
```

Crear archivo `.env` con tus credenciales:

```
PORT=3000
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=crud_s3
AWS_ACCESS_KEY_ID=tu_access_key
AWS_SECRET_ACCESS_KEY=tu_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=nombre_bucket_principal
AWS_BUCKET_BACKUP=nombre_bucket_backup
```

Ejecutar servidor:

```bash
npm run dev
```

> El backend correrá en `http://localhost:3000`.

---

### 3️⃣ Frontend

```bash
cd frontend
npm install
```

Editar `src/services/productosService.js` para apuntar al backend local:

```js
const API_URL = "http://localhost:3000/productos";
```

Ejecutar:

```bash
npm run dev
```

> El frontend correrá en `http://localhost:5173`.

---

## 🚀 Funcionalidades principales

1. **CRUD de Productos**

   * Agregar producto con nombre, descripción, precio, stock y **imagen subida a S3**.
   * Editar producto existente.
   * Eliminar producto (se elimina la imagen del bucket también).
   * Listar todos los productos.

2. **Backup y Restauración**

   * **Backup:** copia todas las imágenes del bucket principal al bucket de backup.
   * **Restaurar:** copia todas las imágenes del bucket de backup al bucket principal.

3. **Bucket público**

   * Las imágenes son accesibles directamente desde cualquier navegador.
   * Política aplicada:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<tu-bucket>/*"
    }
  ]
}
```

---

## 📁 Estructura del proyecto

```
crud-s3-render/
├─ backend/
│  ├─ index.js
│  ├─ routes/
│  ├─ controllers/
│  ├─ services/
│  ├─ db/
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ pages/Productos.jsx
│  │  ├─ services/productosService.js
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  ├─ package.json
│  └─ vite.config.js
```

---

## 🔗 Despliegue en Render

### 1️⃣ Backend

* Tipo de servicio: **Web Service**
* Comando de build: `npm install`
* Comando de start: `node index.js`
* Variables de entorno: las mismas del `.env` local.
* URL resultante: (https://lab-09-backend.onrender.com)

### 2️⃣ Frontend

* Tipo de servicio: **Static Site**
* Comando de build: `npm install && npm run build`
* Carpeta a publicar: `dist`
* URL resultante: (https://lab-09-front-1.onrender.com)

> Nota: Asegúrate de que `productosService.js` apunte al **backend desplegado**:

```js
const API_URL = "https://lab-09-backend.onrender.com/productos";
```

---

## 📝 Notas importantes

* El proyecto funciona correctamente **aunque se cambien los buckets**, gracias a la configuración de backup y restauración.
* La política de bucket público permite que las imágenes se vean en el frontend sin autenticación.

---


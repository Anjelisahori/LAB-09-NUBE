import { storage } from "./s3.service.js";
import dotenv from "dotenv";
dotenv.config();

export const backupService = {
  backupImages: async () => {
    const sourceBucket = process.env.AWS_BUCKET_NAME;
    const backupBucket = process.env.AWS_BUCKET_BACKUP;
    const objects = await storage.listObjects({ bucket: sourceBucket });

    for (const obj of objects) {
      await storage.copyObject(sourceBucket, obj.Key, backupBucket);
    }

    return `Backup completo: ${objects.length} imágenes copiadas.`;
  },

  restoreImages: async () => {
    const sourceBucket = process.env.AWS_BUCKET_BACKUP;
    const destBucket = process.env.AWS_BUCKET_NAME;
    const objects = await storage.listObjects({ bucket: sourceBucket });

    for (const obj of objects) {
      await storage.copyObject(sourceBucket, obj.Key, destBucket);
    }

    return `Restauración completa: ${objects.length} imágenes restauradas.`;
  }
};

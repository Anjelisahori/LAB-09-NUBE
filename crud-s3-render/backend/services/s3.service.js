import { S3Client, PutObjectCommand, DeleteObjectCommand, CopyObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

export const storage = {
  upload: async (file, { bucket = process.env.AWS_BUCKET_NAME } = {}) => {
    const Key = `${Date.now()}_${file.originalname}`;
    try {
      await s3.send(new PutObjectCommand({
        Bucket: bucket,
        Key,
        Body: fs.createReadStream(file.path),
        ContentType: file.mimetype,
        ACL: "public-read"
      }));
      return `https://${bucket}.s3.amazonaws.com/${Key}`;
    } finally {
      // Borrar archivo temporal siempre
      if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
    }
  },

  delete: async (key, { bucket = process.env.AWS_BUCKET_NAME } = {}) => {
    await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  },

  listObjects: async ({ bucket = process.env.AWS_BUCKET_NAME } = {}) => {
    const res = await s3.send(new ListObjectsV2Command({ Bucket: bucket }));
    return res.Contents || [];
  },

  copyObject: async (sourceBucket, key, destBucket) => {
    await s3.send(new CopyObjectCommand({
      CopySource: `${sourceBucket}/${key}`,
      Bucket: destBucket,
      Key: key,
      ACL: "public-read"
    }));
  }
};

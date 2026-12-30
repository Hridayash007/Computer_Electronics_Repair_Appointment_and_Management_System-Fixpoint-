
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";

import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const PDF_TYPES = {
  "application/pdf": ".pdf",
};

function createUploader({ folder, types, maxSize, field }) {
  const directory = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(directory, { recursive: true });

  const upload = multer({
    storage: multer.diskStorage({
      destination: directory,
      filename: (req, file, cb) => {
        const extension = types[file.mimetype];
        cb(null, crypto.randomUUID() + extension);
      },
    }),
    limits: {
      fileSize: maxSize,
      files: 1,
    },
    fileFilter: (req, file, cb) => {
      if (!types[file.mimetype]) {
        return cb(new AppError("File type not allowed", 400));
      }
      cb(null, true);
    },
  });

  return upload.single(field);
}

export const uploadAvatar = createUploader({
  folder: "avatars",
  types: IMAGE_TYPES,
  maxSize: 2 * 1024 * 1024,
  field: "avatar",
});

export const uploadPdf = createUploader({
  folder: "documents",
  types: PDF_TYPES,
  maxSize: 5 * 1024 * 1024,
  field: "file",
});

// Appointment attachments: up to 5 images or PDFs.
const APPOINTMENT_TYPES = {
  ...IMAGE_TYPES,
  ...PDF_TYPES,
};

const appointmentDirectory = path.join(UPLOAD_ROOT, "appointments");
fs.mkdirSync(appointmentDirectory, { recursive: true });

const appointmentUpload = multer({
  storage: multer.diskStorage({
    destination: appointmentDirectory,
    filename: (req, file, cb) => {
      const extension = APPOINTMENT_TYPES[file.mimetype];
      cb(null, crypto.randomUUID() + extension);
    },
  }),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
  },
  fileFilter: (req, file, cb) => {
    if (!APPOINTMENT_TYPES[file.mimetype]) {
      return cb(new AppError("Only JPG, PNG, WebP and PDF files are allowed.", 400));
    }
    cb(null, true);
  },
});

export const uploadAppointments = appointmentUpload.array("attachments", 5);

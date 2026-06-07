# Uploads Directory

This folder stores user-uploaded files (images, videos, etc.) locally.

For production, consider using:
- AWS S3
- Google Cloud Storage
- Azure Blob Storage
- Cloudinary

## Recommended Setup

Update the server to handle file uploads using libraries like:
- `multer` - Middleware for handling file uploads
- `sharp` - Image processing
- `aws-sdk` - AWS S3 integration

Example implementation:
```javascript
import multer from 'multer';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });
```

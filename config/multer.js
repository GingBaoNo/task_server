const multer = require('multer');
const cloudinary = require('./cloudinary');

const storage = multer.memoryStorage();

const upload = multer({ storage });

const uploadToCloudinary = (buffer, folder, resourceType) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result.secure_url);
        }
      }
    );
    
    uploadStream.end(buffer);
  });
};

const uploadAvatar = [
  upload.single('avatar'),
  async (req, res, next) => {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        success: false,
        message: 'Không có file nào được tải lên'
      });
    }

    try {
      req.fileUrl = await uploadToCloudinary(req.file.buffer, 'avatars', 'image');
      next();
    } catch (error) {
      next(error);
    }
  }
];

const uploadTaskFile = [
  upload.single('file'),
  async (req, res, next) => {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        success: false,
        message: 'Không có file nào được tải lên'
      });
    }

    try {
      const resourceType = req.file.mimetype.startsWith('image/') ? 'image' : 'raw';
      req.fileUrl = await uploadToCloudinary(req.file.buffer, 'task-images', resourceType);
      next();
    } catch (error) {
      next(error);
    }
  }
];

module.exports = { uploadAvatar, uploadTaskFile };
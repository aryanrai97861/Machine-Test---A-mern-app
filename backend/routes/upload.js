const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { uploadAndDistribute } = require('../controllers/uploadController');
const auth = require('../middleware/authMiddleware');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.csv', '.xlsx', '.xls'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only csv, xlsx, xls files are allowed'), false);
  }
};

const upload = multer({ storage, fileFilter });

router.post('/', auth, upload.single('file'), uploadAndDistribute);

module.exports = router;

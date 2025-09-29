const express = require('express');
const router = express.Router();
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const auth = require('../middleware/auth');

const storage = new CloudinaryStorage({
  cloudinary,
  params:{ folder:'cyberforge_uploads', allowed_formats:['jpg','png','jpeg','svg','webp'] }
});
const parser = multer({storage});

router.post('/image', auth, parser.single('file'), (req,res)=>{
  if(!req.file) return res.status(400).json({message:'No file'});
  res.json({url:req.file.path, info:req.file});
});

module.exports = router;

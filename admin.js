const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { User } = require('../models');
const auth = require('../middleware/auth');

router.post('/change-password', auth, async (req,res)=>{
  const { oldPassword, newPassword } = req.body;
  const user = await User.findByPk(req.user.id);
  if(!user) return res.status(404).json({message:'User not found'});
  const ok = await bcrypt.compare(oldPassword, user.password);
  if(!ok) return res.status(401).json({message:'Old password incorrect'});
  if(!newPassword || newPassword.length<8) return res.status(400).json({message:'Password must be >=8 chars'});
  user.password = await bcrypt.hash(newPassword,10);
  await user.save();
  res.json({message:'Password updated'});
});

module.exports = router;

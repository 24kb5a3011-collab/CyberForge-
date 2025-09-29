#!/usr/bin/env node
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../models');

const [,,username,newPass] = process.argv;
if(!username||!newPass){ console.error('Usage: node scripts/set-admin-password.js <username> <newPassword>'); process.exit(1); }

(async()=>{
  await sequelize.authenticate();
  await sequelize.sync();
  const user = await User.findOne({where:{username}});
  if(!user) return console.error('User not found');
  user.password = await bcrypt.hash(newPass,10);
  await user.save();
  console.log('Password updated for', username);
  process.exit(0);
})();

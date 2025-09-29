const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const { sequelize, User } = require('./models');
const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const messageRoutes = require('./routes/messages');

const app = express();
app.use(helmet());
app.use(rateLimit({ windowMs: 15*60*1000, max: 200 }));
app.use(cors());
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/admin', require('./routes/admin'));
app.use('/api/uploads', require('./routes/uploads'));

const PORT = process.env.PORT || 4000;

async function start(){
  try{
    await sequelize.authenticate();
    await sequelize.sync();

    const createDefaultAdmin = process.env.CREATE_DEFAULT_ADMIN === 'true';
    if(createDefaultAdmin){
      const admin = await User.findOne({ where: { username: 'admin' } });
      if(!admin){
        const bcrypt = require('bcrypt');
        const pass = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD || 'admin123',10);
        await User.create({ username:'admin', password: pass, role:'admin' });
        console.log('Default admin created');
      }
    }

    app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
  } catch(err){
    console.error(err);
  }
}

start();

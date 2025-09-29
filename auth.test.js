const request = require('supertest');
const app = require('../testApp');
const { sequelize, User } = require('../models');
const bcrypt = require('bcrypt');

beforeAll(async ()=>{
  await sequelize.sync({force:true});
  const pass = await bcrypt.hash('testpass',10);
  await User.create({username:'testadmin',password:pass});
});

afterAll(async()=>{await sequelize.close();});

test('admin can login and receive token', async ()=>{
  const res = await request(app).post('/api/auth/login').send({username:'testadmin',password:'testpass'});
  expect(res.statusCode).toBe(200);
  expect(res.body.token).toBeDefined();
});

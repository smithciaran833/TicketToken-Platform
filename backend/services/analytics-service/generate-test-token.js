const jwt = require('jsonwebtoken');
require('dotenv').config();

const testPayload = {
  userId: 'test-user-123',
  tenantId: 'test-tenant-456', 
  role: 'admin',
  iat: Math.floor(Date.now() / 1000),
  exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour
};

const secret = process.env.JWT_SECRET || 'your_jwt_secret_here';
const token = jwt.sign(testPayload, secret);

console.log('Test JWT Token:');
console.log(token);
console.log('\nUse this token in Authorization header as: Bearer ' + token);

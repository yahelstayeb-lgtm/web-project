// server/src/user/userController.api.test.js
const axios = require('axios');

const BASE_URL = 'http://localhost:4000/users';

describe('User API Tests', () => {
  let testUser = null;

  // יצירת משתמש חדש
  test('Create new user', async () => {
    const random = Math.floor(Math.random() * 100000);
    const userData = {
      username: `testuser${random}`,
      email: `test${random}@test.com`,
      password: '123456',
    };

    const response = await axios.post(BASE_URL, userData);

    expect(response.status).toBe(201);
    expect(response.data.email).toBe(userData.email);

    testUser = response.data; // נשמור את המשתמש לבדיקה הבאה
  });

  // קבלת כל המשתמשים
  test('Get all users', async () => {
    const response = await axios.get(BASE_URL);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  // קבלת משתמש לפי ID
  test('Get user by ID', async () => {
    const response = await axios.get(`${BASE_URL}/${testUser._id}`);

    expect(response.status).toBe(200);
    expect(response.data.username).toBe(testUser.username);
  });

  // עדכון משתמש
  test('Update user', async () => {
    const response = await axios.put(`${BASE_URL}/${testUser._id}`, {
      username: 'UpdatedUser',
    });

    expect(response.status).toBe(200);
    expect(response.data.username).toBe('UpdatedUser');
  });

  // התחברות עם סיסמה נכונה
  test('Sign in user', async () => {
    const response = await axios.post(`${BASE_URL}/sign-in`, {
      email: testUser.email,
      password: '123456',
    });

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('message', 'Sign in successful');
  });

  // מחיקת משתמש
  test('Delete user', async () => {
    const response = await axios.delete(`${BASE_URL}/${testUser._id}`);

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('message', 'User deleted successfully');
  });
});
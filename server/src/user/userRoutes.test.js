
const puppeteer = require('puppeteer');
const axios = require('axios');

const BASE_URL = 'http://localhost:4000/users';

describe('User API Tests', () => {

  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--single-process"
    ]
});
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

 test('Create new user', async () => {
  const random = Math.floor(Math.random() * 100000);
  const testEmail = `test${random}@test.com`;
  const response = await axios.post(BASE_URL, {
    username: `testuser${random}`,
    email: testEmail,
    password: "123456"
  });

  expect(response.status).toBe(201);
  expect(response.data.email).toBe(testEmail); // השתמש ב־testEmail כאן
});

  test('Get all users', async () => {
    const response = await axios.get(BASE_URL);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  test('User Sign In', async () => {
    const response = await axios.post(`${BASE_URL}/sign-in`, {
      email: "test@test.com",
      password: "123456"
    });

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty("message", "Sign in successful");
  });
  });
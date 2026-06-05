const { test, expect } = require('@playwright/test');

test('QKart login page loads', async ({ page }) => {
  await page.goto('https://qkartfrontendnew.vercel.app/login');
  await expect(page).toHaveTitle(/QKart/);
});



test('QKart login works', async ({ page }) => {
  await page.goto('https://qkartfrontendnew.vercel.app/login');
  await page.fill('input[name="username"]', 'playitright');
  await page.fill('input[name="password"]', 'play_123');
  await page.click('button:has-text("Login to QKart")');
  await expect(page).toHaveURL('https://qkartfrontendnew.vercel.app/');
});
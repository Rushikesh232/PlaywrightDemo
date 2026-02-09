// tests/example.spec.ts
import { test, expect } from '@playwright/test';

test('login', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.locator('//a[text()="Log in"]').click();
  await page.waitForTimeout(2000);
  await page.locator('//input[@id="loginusername"]').fill('panvol');
  await page.locator('//input[@id="loginpassword"]').fill('test@123');
  await page.locator('//button[text()="Log in"]').click();
  await page.waitForTimeout(3000); 
  await page.locator('//a[text()="Nexus 6"]').click();
  await page.waitForTimeout(2000);
  await page.locator('//a[text()="Add to cart"]').click();
  await page.waitForTimeout(2000);
});

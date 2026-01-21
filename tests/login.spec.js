import { test, expect } from '@playwright/test';
import { beforeEach } from 'node:test';

test.beforeEach(async({page}) => {
  await page.goto('https://logintesting-nine.vercel.app')
})

test('User can login successfully', async ({ page }) => {
  // await page.goto('https://logintesting-nine.vercel.app');

  await page.getByTestId('inputEmail').fill('admin@test.com');
  await page.getByTestId('inputPassword').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/home.html/);
});

test('user cannot login with wrong credentials', async({page}) => {
  // await page.goto('https://logintesting-nine.vercel.app');

  await page.getByTestId('inputEmail').fill('coba@test.com');
  await page.getByTestId('inputPassword').fill('wrong123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('#message')).toHaveText('Email atau password salah');
  await expect(page).not.toHaveURL(/home.html/);
  // await expect(page).toHaveURL(/index.html/);
});

test('user not fill form', async({page}) => {
  // await page.goto('https://logintesting-nine.vercel.app');

  // await page.getByTestId('inputEmail').fill('');
  // await page.getByTestId('inputPassword').fill('');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('#message')).toHaveText('Email dan password wajib diisi');
  await expect(page).not.toHaveURL(/home.html/);

  // await expect(page).toHaveURL(/index.html/);
});